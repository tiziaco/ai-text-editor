import type { Editor } from "@tiptap/react";

// Get the text before a given position in plain text format
export const getPrevText = (editor: Editor, position: number): string => {
	return editor.state.doc.textBetween(0, position, '\n\n');
};

// Get selected text as plain text
export const getSelectionText = (editor: Editor): string => {
	const { from, to } = editor.state.selection;
	return editor.state.doc.textBetween(from, to, ' ');
};