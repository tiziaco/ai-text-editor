import { useEditorStore } from "@/store/use-editor-store";

export const undo = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().undo().run();
};

export const redo = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().redo().run();
};

export const canUndo = () => {
	const { editor } = useEditorStore.getState();
	return editor?.can().undo() ?? false;
};

export const canRedo = () => {
	const { editor } = useEditorStore.getState();
	return editor?.can().redo() ?? false;
};
