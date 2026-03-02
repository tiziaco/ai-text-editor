import { create } from "zustand";
import { type Editor } from "@tiptap/react";

interface EditorState {
	editor: Editor | null;
	setEditor: (editor: Editor | null) => void;
}

export const useEditorStore = create<EditorState>()((set, get) => ({
	editor: null,
	setEditor: (editor) => {
		// Only update if editor reference actually changed
		// This prevents infinite loops from event callbacks
		if (get().editor !== editor) {
			set({ editor });
		}
	},
}));
