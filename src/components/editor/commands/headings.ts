import { useEditorStore } from "@/store/use-editor-store";
import { Level } from '@tiptap/extension-heading';

export const setHeading = (level: Level) => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleHeading({ level }).run();
};

export const setParagraph = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().setParagraph().run();
};
