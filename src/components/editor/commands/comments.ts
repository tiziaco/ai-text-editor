import { useEditorStore } from "@/store/use-editor-store";

export const addPendingComment = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().addPendingComment().run();
};
