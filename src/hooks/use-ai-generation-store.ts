"use client";

import { useEffect, useState } from "react";
import type { Editor } from "@tiptap/core";

/**
 * React hook to subscribe to AI generation extension state
 * 
 * Usage:
 * ```tsx
 * const { isStreaming, hasCompletion, error } = useAiGenerationStore(editor);
 * ```
 */
export function useAiGenerationStore(editor: Editor | null) {
  const [state, setState] = useState({
    isStreaming: false,
    hasCompletion: false,
    error: null as Error | null,
  });

  useEffect(() => {
    if (!editor) return;

    const updateState = () => {
      const storage = editor.extensionStorage.aiGeneration;
      setState({
        isStreaming: storage?.isStreaming || false,
        hasCompletion: storage?.completionState !== null,
        error: storage?.error || null,
      });
    };

    // Initial update
    updateState();

    // Subscribe to editor changes
    editor.on("update", updateState);
    editor.on("transaction", updateState);

    return () => {
      editor.off("update", updateState);
      editor.off("transaction", updateState);
    };
  }, [editor]);

  return state;
}
