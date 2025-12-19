import type { Editor } from "@tiptap/core";

/**
 * Hook to access AI generation state
 * Use this in React components to reactively track AI state
 */
export function useAiGenerationState(editor: Editor | null) {
  if (!editor) {
    return {
      isStreaming: false,
      hasCompletion: false,
      error: null,
      completionState: null,
    };
  }

  const storage = editor.extensionStorage.aiGeneration;

  return {
    isStreaming: storage?.isStreaming || false,
    hasCompletion: storage?.completionState !== null,
    error: storage?.error || null,
    completionState: storage?.completionState || null,
  };
}

/**
 * Check if AI completion is active
 */
export function hasAiCompletion(editor: Editor | null): boolean {
  if (!editor) return false;
  return editor.isActive("ai-completion");
}

/**
 * Check if AI is currently streaming
 */
export function isAiStreaming(editor: Editor | null): boolean {
  if (!editor) return false;
  return editor.extensionStorage.aiGeneration?.isStreaming || false;
}

/**
 * Get current AI error if any
 */
export function getAiError(editor: Editor | null): Error | null {
  if (!editor) return null;
  return editor.extensionStorage.aiGeneration?.error || null;
}

/**
 * Safe wrapper for AI commands with error handling
 */
export async function safeAiGenerate(
  editor: Editor,
  options: Parameters<Editor["commands"]["aiGenerate"]>[0]
): Promise<boolean> {
  try {
    return editor.commands.aiGenerate(options);
  } catch (error) {
    console.error("AI generation failed:", error);
    editor.commands.aiClear();
    return false;
  }
}
