import { useEditorStore } from "@/store/use-editor-store";

export type TextAlignment = "left" | "center" | "right" | "justify";

export const setTextAlign = (alignment: TextAlignment) => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().setTextAlign(alignment).run();
};
