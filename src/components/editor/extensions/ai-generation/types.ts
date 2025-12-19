import type { Editor } from "@tiptap/core";

/**
 * Mode for AI generation
 * - insert: Insert AI content at cursor/selection end
 * - replace: Replace current selection with AI content
 */
export type AiGenerationMode = "insert" | "replace";

/**
 * State of AI generation in the extension storage
 */
export interface AiGenerationStorage {
  /** Whether AI is currently streaming */
  isStreaming: boolean;
  /** Current completion ID */
  completionId: string | null;
  /** Error if generation failed */
  error: Error | null;
  /** Current completion state */
  completionState: CompletionState | null;
}

/**
 * State tracked during AI completion
 */
export interface CompletionState {
  /** Unique ID for this completion */
  id: string;
  /** Original selection start position */
  originalFrom: number;
  /** Original selection end position */
  originalTo: number;
  /** Original text that was selected */
  originalText: string;
  /** Mode of generation */
  mode: AiGenerationMode;
  /** Current start position of completion */
  completionStartPos: number;
  /** Current end position of completion */
  completionEndPos: number;
  /** Timestamp when started */
  startedAt: number;
}

/**
 * Options for AI generation command
 */
export interface AiGenerateOptions {
  /** The prompt or context text */
  prompt: string;
  /** Type of AI operation */
  option: "improve" | "fix" | "shorter" | "longer" | "continue" | "zap";
  /** Additional command for 'zap' option */
  command?: string;
  /** Mode of generation */
  mode: AiGenerationMode;
  /** Optional callback when streaming completes */
  onComplete?: () => void;
  /** Optional callback on error */
  onError?: (error: Error) => void;
}

/**
 * Options for streaming handler
 */
export interface StreamOptions {
  /** Completion state */
  state: CompletionState;
  /** Callback when streaming completes */
  onComplete?: () => void;
  /** Callback on error */
  onError?: (error: Error) => void;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    aiGeneration: {
      aiGenerate: (options: AiGenerateOptions) => ReturnType;
      aiAccept: () => ReturnType;
      aiReject: () => ReturnType;
      aiClear: () => ReturnType;
    };
  }
  
  interface Storage {
    aiGeneration: AiGenerationStorage;
  }
}
