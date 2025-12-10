import { useEditorStore } from "@/store/use-editor-store";

/**
 * Hook that returns the editor instance with guaranteed non-null type.
 * Use this in components that require the editor to be initialized.
 * Throws an error if editor is not available (indicates improper usage).
 */
export const useRequiredEditor = () => {
  const editor = useEditorStore((state) => state.editor);

  if (!editor) {
    throw new Error("Editor is not initialized. This component must be used within an active editor context.");
  }

  return editor;
};
