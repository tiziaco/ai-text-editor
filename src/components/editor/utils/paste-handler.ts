import { Editor } from '@tiptap/react';

/**
 * Creates a paste handler function for the Tiptap editor.
 * Handles:
 * 1. Image files (screenshots, direct image copy)
 * 2. HTML pasted content with embedded images
 *
 * @param editor - The Tiptap editor instance
 * @returns A handler function for the handlePaste event
 */
export function createPasteHandler(editor: Editor | null) {
	return (view: any, event: ClipboardEvent) => {
		// Prefer TipTap/ProseMirror-level handling so it runs inside the editor pipeline
		const clipboard = event.clipboardData;
		if (!clipboard) return false;

		// 1) Handle image files (screenshots, direct image copy)
		if (clipboard.items) {
			const files: File[] = [];
			for (let i = 0; i < clipboard.items.length; i++) {
				const item = clipboard.items[i];
				if (item.type && item.type.startsWith('image/')) {
					const file = item.getAsFile();
					if (file) files.push(file);
				}
			}

			if (files.length > 0) {
				event.preventDefault();
				files.forEach((file) => {
					const reader = new FileReader();
					reader.addEventListener('load', () => {
						const src = reader.result as string;
						// `editor` will be available at runtime; use its command API to insert the image
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						// @ts-ignore
						editor?.chain().focus().setImage({ src }).run();
					});
					reader.readAsDataURL(file);
				});
				return true;
			}
		}

		// 2) Handle HTML pasted content (copy-from-web often provides an <img> tag)
		const html = clipboard.getData('text/html');
		if (html) {
			const m = html.match(/<img[^>]+src=["']?([^"' >]+)["']?[^>]*>/i);
			if (m && m[1]) {
				event.preventDefault();
				const src = m[1];
				// Insert as remote URL or data URL
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				// @ts-ignore
				editor?.chain().focus().setImage({ src }).run();
				return true;
			}
		}

		// Let the editor handle other paste types
		return false;
	};
}
