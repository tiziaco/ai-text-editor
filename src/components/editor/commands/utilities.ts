import { useEditorStore } from "@/store/use-editor-store";

export const print = () => {
	window.print();
};

export const toggleSpellCheck = () => {
	const { editor } = useEditorStore.getState();
	const current = editor?.view.dom.getAttribute("spellcheck");
	editor?.view.dom.setAttribute("spellcheck", current === "false" ? "true" : "false");
};

export const focusEditor = () => {
	const { editor } = useEditorStore.getState();
	editor?.commands.focus();
};
