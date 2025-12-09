import { Editor } from '@tiptap/react';

/**
 * Creates a blob from data and triggers a download
 */
export function downloadBlob(blob: Blob, fileName: string): void {
	const url = window.URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = fileName;
	a.click();
	window.URL.revokeObjectURL(url);
}

/**
 * Saves editor content as JSON
 */
export function saveAsJSON(editor: Editor | null, documentTitle: string): void {
	if (!editor) return;
	const json = editor.getJSON();
	const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
	downloadBlob(blob, `${documentTitle}.json`);
}

/**
 * Saves editor content as HTML
 */
export function saveAsHTML(editor: Editor | null, documentTitle: string): void {
	if (!editor) return;
	const html = editor.getHTML();
	const blob = new Blob([html], { type: 'text/html' });
	downloadBlob(blob, `${documentTitle}.html`);
}

/**
 * Saves editor content as plain text
 */
export function saveAsText(editor: Editor | null, documentTitle: string): void {
	if (!editor) return;
	const text = editor.getText();
	const blob = new Blob([text], { type: 'text/plain' });
	downloadBlob(blob, `${documentTitle}.txt`);
}

/**
 * Triggers browser print dialog
 */
export function printDocument(): void {
	window.print();
}
