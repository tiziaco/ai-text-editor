import { useEditorStore } from "@/store/use-editor-store";

export const setFontSize = (size: string) => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().setFontSize(size).run();
};

export const setFontFamily = (family: string) => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().setFontFamily(family).run();
};

export const setLineHeight = (height: string) => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().setLineHeight(height).run();
};

export const getFontSize = (): string => {
	const { editor } = useEditorStore.getState();
	return editor?.getAttributes("textStyle").fontSize?.replace("px", "") || "16";
};

export const getFontFamily = (): string => {
	const { editor } = useEditorStore.getState();
	return editor?.getAttributes("textStyle").fontFamily || "Arial";
};

export const getLineHeight = (): string => {
	const { editor } = useEditorStore.getState();
	return editor?.getAttributes("paragraph").lineHeight || "normal";
};
