"use client"

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

export default function Editor() {
	const editor = useEditor({
		extensions: [StarterKit],
		content: '<p>Hello World!</p>',
		// Don't render immediately on the server to avoid SSR issues
		immediatelyRender: false,
	})

	return (
		<div className="size-full overflow-x-auto bg-[#F9FBFD] px-4 print:p-0 print:bg-white print:overflow-visible">
			<EditorContent editor={editor} />
		</div>
	)
}
