import type { Editor } from "@tiptap/core";
import type { CompletionState, StreamOptions } from "./types";
import { markdownToHTML } from "../../utils/markdown-to-html";

/**
 * Call the AI generation API
 */
export async function callAiGenerationApi(
  prompt: string,
  option: string,
  command?: string
): Promise<ReadableStream<Uint8Array>> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt, option, command }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("You have reached your request limit for the day.");
    }
    throw new Error(`Failed to generate text: ${response.statusText}`);
  }

  if (!response.body) {
    throw new Error("No response body");
  }

  return response.body;
}

/**
 * Handle streaming AI completion into the editor
 * This runs in the extension context, not React component
 */
export async function handleAiStream(
  editor: Editor,
  stream: ReadableStream<Uint8Array>,
  options: StreamOptions
): Promise<void> {
  const { state, onComplete, onError } = options;
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let accumulated = "";
  let currentState = { ...state };

  // Update storage to indicate streaming
  editor.extensionStorage.aiGeneration.isStreaming = true;
  editor.extensionStorage.aiGeneration.completionState = currentState;

  try {
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      accumulated += chunk;

      // Update the editor with the new content
      currentState = updateStreamingCompletion(editor, accumulated, currentState);
    }

    // Flush any remaining bytes
    const remaining = decoder.decode();
    if (remaining) {
      accumulated += remaining;
      currentState = updateStreamingCompletion(editor, accumulated, currentState);
    }

    // Update storage
    editor.extensionStorage.aiGeneration.completionState = currentState;
    editor.extensionStorage.aiGeneration.isStreaming = false;
    editor.extensionStorage.aiGeneration.error = null;

    // Call completion callback
    if (onComplete) {
      onComplete();
    }
  } catch (error) {
    // Handle error
    editor.extensionStorage.aiGeneration.isStreaming = false;
    editor.extensionStorage.aiGeneration.error = error as Error;

    if (onError) {
      onError(error as Error);
    }

    throw error;
  }
}

/**
 * Update streaming completion in the editor
 * Uses transactions to update content incrementally
 */
function updateStreamingCompletion(
  editor: Editor,
  completion: string,
  state: CompletionState
): CompletionState {
  if (!completion) return state;

  // Convert markdown to HTML
  const html = markdownToHTML(completion);
  const element = document.createElement("div");
  element.innerHTML = html;
  const content = element.textContent || html;

  const { mode, originalFrom, originalTo, completionStartPos, completionEndPos, id, originalText } = state;

  // Calculate the base insert position
  const insertPos = mode === "replace" ? originalFrom : originalTo;

  // Check if this is the first insertion
  const isFirstInsertion = completionStartPos === completionEndPos;

  const tr = editor.state.tr;
  tr.setMeta("addToHistory", false);
  tr.setMeta("aiGeneration", true); // Mark transaction as AI-related

  if (isFirstInsertion) {
    // First insertion
    // For replace mode, delete original selection first
    if (mode === "replace" && originalTo > originalFrom) {
      tr.delete(originalFrom, originalTo);
    }

    // Insert content
    tr.insertText(content, insertPos);

    // Calculate new end position
    const newEndPos = insertPos + content.length;

    // Apply AI completion mark
    tr.addMark(
      insertPos,
      newEndPos,
      editor.state.schema.marks["ai-completion"].create({
        completionId: id,
        originalText: originalText,
        color: "#86efac70", // Green tint for completion
      })
    );

    editor.view.dispatch(tr);

    return {
      ...state,
      completionStartPos: insertPos,
      completionEndPos: newEndPos,
    };
  } else {
    // Subsequent updates - replace old content with new
    // Delete old content
    if (completionEndPos > completionStartPos) {
      tr.delete(completionStartPos, completionEndPos);
    }

    // Insert new content at the same start position
    tr.insertText(content, completionStartPos);

    // Calculate new end position
    const newEndPos = completionStartPos + content.length;

    // Apply AI completion mark
    tr.addMark(
      completionStartPos,
      newEndPos,
      editor.state.schema.marks["ai-completion"].create({
        completionId: id,
        originalText: originalText,
        color: "#86efac70",
      })
    );

    editor.view.dispatch(tr);

    return {
      ...state,
      completionEndPos: newEndPos,
    };
  }
}
