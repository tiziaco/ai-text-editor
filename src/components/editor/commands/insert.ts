import { useEditorStore } from "@/store/use-editor-store";

export const setImage = (src: string) => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().setImage({ src }).run();
};

export const setLink = (href: string) => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().extendMarkRange('link').setLink({ href }).run();
};

export const unsetLink = () => {
	const { editor } = useEditorStore.getState();
	editor?.chain().focus().unsetLink().run();
};

export const getLinkHref = (): string => {
	const { editor } = useEditorStore.getState();
	return editor?.getAttributes("link").href || "";
};
