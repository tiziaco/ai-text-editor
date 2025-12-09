import { useEditorStore } from "@/store/use-editor-store";

export const toggleBulletList = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleBulletList().run();
};

export const toggleOrderedList = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleOrderedList().run();
};

export const toggleTaskList = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().toggleTaskList().run();
};
