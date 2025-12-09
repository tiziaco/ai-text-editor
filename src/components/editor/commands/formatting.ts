import { useEditorStore } from "@/store/use-editor-store";

// Text formatting commands
export const toggleBold = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleBold().run();
};

export const toggleItalic = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleItalic().run();
};

export const toggleUnderline = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleUnderline().run();
};

export const toggleStrike = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleStrike().run();
};

export const unsetAllMarks = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().unsetAllMarks().run();
};
