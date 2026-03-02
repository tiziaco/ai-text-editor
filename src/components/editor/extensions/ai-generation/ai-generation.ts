import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Mapping } from "@tiptap/pm/transform";
import { TextSelection } from "@tiptap/pm/state";
import type {
  AiGenerationStorage,
  AiGenerateOptions,
  CompletionState,
} from "./types";
import { callAiGenerationApi, handleAiStream } from "./ai-provider";
import { addAIHighlight, removeAIHighlight } from "../ai-highlight";

export interface AiGenerationOptions {
  /** Default timeout for AI requests in milliseconds */
  timeout?: number;
}

/**
 * AI Generation Extension
 * 
 * This extension provides AI-powered text generation, editing, and completion.
 * It manages the full lifecycle of AI interactions:
 * - Highlighting selected text for context
 * - Streaming AI responses
 * - Preview with accept/reject workflow
 * - Proper transaction and history management
 * 
 * Architecture:
 * - Uses extension storage for state management
 * - Separate marks for context (ai-highlight) and completion (ai-completion)
 * - Commands for all AI operations
 * - ProseMirror plugin for position tracking
 */
export const AiGeneration = Extension.create<AiGenerationOptions>({
  name: "aiGeneration",

  addOptions() {
    return {
      timeout: 60000, // 60 seconds
    };
  },

  addStorage(): AiGenerationStorage {
    return {
      isStreaming: false,
      completionId: null,
      error: null,
      completionState: null,
    };
  },

  addCommands() {
    return {
      /**
       * Generate AI content based on a prompt
       */
      aiGenerate:
        (options: AiGenerateOptions) =>
        ({ editor, state, dispatch }) => {
          const { prompt, option, command, mode, onComplete, onError } = options;
          
          // Capture selection positions BEFORE any modifications
          const { from, to } = state.selection;
          const originalText = state.doc.textBetween(from, to);

          // Clear any previous completion (only clears marks and storage, doesn't change positions)
          if (this.storage.completionState) {
            editor.commands.aiClear();
          }

          // Add highlight to show context (blue)
          if (to > from) {
            addAIHighlight(editor, "#c1ecf970");
          }

          // Create completion state with captured positions
          const completionState: CompletionState = {
            id: `completion-${Date.now()}`,
            originalFrom: from,
            originalTo: to,
            originalText,
            mode,
            completionStartPos: mode === "replace" ? from : to,
            completionEndPos: mode === "replace" ? from : to,
            startedAt: Date.now(),
          };

          // Store in extension storage
          this.storage.completionId = completionState.id;
          this.storage.completionState = completionState;

          // Start async generation (don't block the command)
          setTimeout(async () => {
            try {
              const stream = await callAiGenerationApi(prompt, option, command);

              await handleAiStream(editor, stream, {
                state: completionState,
                onComplete: () => {
                  // Remove context highlight, keep completion highlight
                  removeAIHighlight(editor);
                  if (onComplete) onComplete();
                },
                onError: (error) => {
                  // Clean up on error
                  editor.commands.aiClear();
                  if (onError) onError(error);
                },
              });
            } catch (error) {
              console.error("AI generation error:", error);
              this.storage.error = error as Error;
              this.storage.isStreaming = false;
              editor.commands.aiClear();
              if (onError) onError(error as Error);
            }
          }, 0);

          return true;
        },

      /**
       * Accept the current AI completion
       * Creates ONE history entry with the final content (no marks)
       */
      aiAccept:
        () =>
        ({ state, dispatch }) => {
          const completionState = this.storage.completionState;
          if (!completionState) return false;

          if (!dispatch) return true;

          const { completionStartPos, completionEndPos } = completionState;

          // Get the generated content (currently has marks)
          const generatedContent = state.doc.textBetween(
            completionStartPos,
            completionEndPos,
            ""
          );

          // Create ONE transaction that does everything
          const tr = state.tr;
          tr.setMeta("addToHistory", true);
          tr.setMeta("aiAccept", true);

          // Step 1: Delete content with marks
          tr.delete(completionStartPos, completionEndPos);

          // Step 2: Re-insert content without marks at the same position
          tr.insertText(generatedContent, completionStartPos);

          // Step 3: Remove any remaining marks from entire document
          const completionMark = state.schema.marks["ai-completion"];
          const highlightMark = state.schema.marks["ai-highlight"];

          if (completionMark) {
            tr.removeMark(0, tr.doc.nodeSize - 2, completionMark);
          }

          if (highlightMark) {
            tr.removeMark(0, tr.doc.nodeSize - 2, highlightMark);
          }

          dispatch(tr);

          // Clear storage after dispatch
          this.storage.completionState = null;
          this.storage.completionId = null;
          this.storage.error = null;

          return true;
        },

      /**
       * Reject the current AI completion
       * Restores original content
       */
      aiReject:
        () =>
        ({ state, dispatch }) => {
          const completionState = this.storage.completionState;
          if (!completionState) return false;

          if (!dispatch) return true;

          const {
            mode,
            originalFrom,
            originalTo,
            originalText,
            completionStartPos,
            completionEndPos,
          } = completionState;

          // Create transaction that won't be added to history
          const tr = state.tr;
          tr.setMeta("addToHistory", false);
          tr.setMeta("aiReject", true);

          // Delete the AI-generated completion
          if (completionEndPos > completionStartPos) {
            tr.delete(completionStartPos, completionEndPos);
          }

          // For replace mode, restore original text
          if (mode === "replace" && originalText) {
            tr.insertText(originalText, originalFrom);
          }

          // Remove all marks after content changes
          const completionMark = state.schema.marks["ai-completion"];
          const highlightMark = state.schema.marks["ai-highlight"];

          if (completionMark) {
            tr.removeMark(0, tr.doc.nodeSize - 2, completionMark);
          }

          if (highlightMark) {
            tr.removeMark(0, tr.doc.nodeSize - 2, highlightMark);
          }

          // Set cursor position in the same transaction
          const cursorPos = mode === "replace" ? originalFrom + (originalText?.length || 0) : originalTo;
          tr.setSelection(TextSelection.create(tr.doc, cursorPos));

          dispatch(tr);

          // Clear storage after dispatch
          this.storage.completionState = null;
          this.storage.completionId = null;
          this.storage.error = null;

          return true;
        },

      /**
       * Clear AI state without restoring content
       * Useful for canceling or error cleanup
       */
      aiClear:
        () =>
        ({ state, dispatch }) => {
          if (!dispatch) return true;

          // Remove all AI-related marks
          const tr = state.tr;
          tr.setMeta("addToHistory", false);

          const completionMark = state.schema.marks["ai-completion"];
          const highlightMark = state.schema.marks["ai-highlight"];

          if (completionMark) {
            tr.removeMark(0, state.doc.nodeSize - 2, completionMark);
          }

          if (highlightMark) {
            tr.removeMark(0, state.doc.nodeSize - 2, highlightMark);
          }

          dispatch(tr);

          // Clear storage
          this.storage.completionState = null;
          this.storage.completionId = null;
          this.storage.error = null;
          this.storage.isStreaming = false;

          return true;
        },
    };
  },

  /**
   * Plugin to track position changes
   * Updates completion positions when document changes
   */
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey("aiGenerationPlugin"),

        appendTransaction: (transactions, oldState, newState) => {
          const completionState = this.storage.completionState;
          if (!completionState) return null;

          // Check if document changed (not just selection)
          const docChanged = transactions.some((tr) => tr.docChanged);
          if (!docChanged) return null;

          // Check if this was an AI transaction (skip those)
          const isAiTransaction = transactions.some(
            (tr) =>
              tr.getMeta("aiGeneration") ||
              tr.getMeta("aiAccept") ||
              tr.getMeta("aiReject")
          );
          if (isAiTransaction) return null;

          // Document changed externally - update positions
          // This handles concurrent editing scenarios
          const mappings = transactions.map((tr) => tr.mapping);
          const mapping = new Mapping(mappings.flatMap((m) => m.maps));

          const newStartPos = mapping.map(completionState.completionStartPos);
          const newEndPos = mapping.map(completionState.completionEndPos);

          // Update storage with new positions
          this.storage.completionState = {
            ...completionState,
            completionStartPos: newStartPos,
            completionEndPos: newEndPos,
          };

          return null;
        },
      }),
    ];
  },

  /**
   * Add keyboard shortcuts for AI operations
   */
  addKeyboardShortcuts() {
    return {
      // Accept AI completion: Cmd/Ctrl + Enter
      "Mod-Enter": () => {
        if (this.storage.completionState) {
          return this.editor.commands.aiAccept();
        }
        return false;
      },
      // Reject AI completion: Cmd/Ctrl + Shift + Enter or Escape
      "Mod-Shift-Enter": () => {
        if (this.storage.completionState) {
          return this.editor.commands.aiReject();
        }
        return false;
      },
      Escape: () => {
        if (this.storage.completionState) {
          return this.editor.commands.aiReject();
        }
        return false;
      },
    };
  },

  /**
   * Cleanup on destroy
   */
  onDestroy() {
    this.storage.completionState = null;
    this.storage.completionId = null;
    this.storage.error = null;
    this.storage.isStreaming = false;
  },
});
