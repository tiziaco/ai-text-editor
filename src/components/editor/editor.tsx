"use client"

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import ImageResize from "tiptap-extension-resize-image"
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Higlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'
import { TableKit } from '@tiptap/extension-table'
import { TextStyleKit } from '@tiptap/extension-text-style'
import { useLiveblocksExtension } from "@liveblocks/react-tiptap";

import { useStorage } from '@liveblocks/react/suspense'
import { useEditorStore } from '@/store/use-editor-store'
import Ruler from './ruler'
import { Threads } from './threads'


interface EditorProps {
	initialContent?: string | undefined;
}

export default function Editor({ initialContent }: EditorProps) {
	const leftMargin = useStorage((root) => root.leftMargin);
	const rightMargin = useStorage((root) => root.rightMargin);

	const { setEditor } = useEditorStore();
	const liveblocks = useLiveblocksExtension({
		initialContent: initialContent,
		offlineSupport_experimental: true,
	});

	const editor = useEditor({
		autofocus: true,
		onCreate({ editor }) {
			setEditor(editor)
			// If editor is empty and we have initialContent, set it
			if (editor.isEmpty && initialContent) {
				editor.commands.setContent(initialContent)
			}
		},
		onDestroy() {
			setEditor(null)
		},
		onUpdate({ editor }) {
			setEditor(editor)
		},
		onSelectionUpdate({ editor }) {
			setEditor(editor)
		},
		onTransaction({ editor }) {
			setEditor(editor)
		},
		onFocus({ editor }) {
			setEditor(editor)
		},
		onBlur({ editor }) {
			setEditor(editor)
		},
		onContentError({ editor }) {
			setEditor(editor)
		},
		editorProps: {
			attributes: {
				style: `padding-left: ${leftMargin ?? 56}px; padding-right: ${rightMargin ?? 56}px;`,
				class: "focus:outline-none print:border-0 bg-white border border-[#C7C7C7] flex flex-col min-h-[1054px] w-[816px] p-8 cursor-text",
			},
			handlePaste: (view, event: ClipboardEvent) => {
				// Prefer TipTap/ProseMirror-level handling so it runs inside the editor pipeline
				const clipboard = event.clipboardData
				if (!clipboard) return false

				// 1) Handle image files (screenshots, direct image copy)
				if (clipboard.items) {
					const files: File[] = []
					for (let i = 0; i < clipboard.items.length; i++) {
						const item = clipboard.items[i]
						if (item.type && item.type.startsWith('image/')) {
							const file = item.getAsFile()
							if (file) files.push(file)
						}
					}

					if (files.length > 0) {
						event.preventDefault()
						files.forEach((file) => {
							const reader = new FileReader()
							reader.addEventListener('load', () => {
								const src = reader.result as string
								// `editor` will be available at runtime; use its command API to insert the image
								// eslint-disable-next-line @typescript-eslint/ban-ts-comment
								// @ts-ignore
								editor?.chain().focus().setImage({ src }).run()
							})
							reader.readAsDataURL(file)
						})
						return true
					}
				}

				// 2) Handle HTML pasted content (copy-from-web often provides an <img> tag)
				const html = clipboard.getData('text/html')
				if (html) {
					const m = html.match(/<img[^>]+src=["']?([^"' >]+)["']?[^>]*>/i)
					if (m && m[1]) {
						event.preventDefault()
						const src = m[1]
						// Insert as remote URL or data URL
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						// @ts-ignore
						editor?.chain().focus().setImage({ src }).run()
						return true
					}
				}

				// Let the editor handle other paste types
				return false
			},
		},
		extensions: [
			liveblocks,
			StarterKit.configure({
				undoRedo: false,
				link: {
					openOnClick: true,
					autolink: true,
					defaultProtocol: 'https',
				}
			}),
			TextAlign.configure({
				types: ['heading', 'paragraph'],
			}),
			Image.configure({ allowBase64: true }),
			ImageResize,
			TableKit,
			TextStyleKit.configure({
				lineHeight: {
					types: ['textStyle'],
				},
			}),
			Higlight.configure({
				multicolor: true,
			}),
			TaskItem.configure({
				nested: true,
			}),
			TaskList,
		],
		// content: 
				// `<table>
        //   <tbody>
        //     <tr>
        //       <th>Name</th>
        //       <th colspan="3">Description</th>
        //     </tr>
        //     <tr>
        //       <td>Cyndi Lauper</td>
        //       <td>Singer</td>
        //       <td>Songwriter</td>
        //       <td>Actress</td>
        //     </tr>
        //   </tbody>
        // </table>`,
		// Don't render immediately on the server to avoid SSR issues
		immediatelyRender: false,
	})

	return (
		<div className="size-full overflow-x-auto bg-[#F9FBFD] px-4 print:p-0 print:bg-white print:overflow-visible">
			<Ruler />
			<div className="min-w-max flex justify-center w-[816px] py-4 print:py-0 mx-auto print:w-full print:min-w-0">
				<EditorContent editor={editor}/>
				<Threads editor={editor} />
			</div>
		</div>
	)
}
