"use client"

import { useEditor, EditorContent } from '@tiptap/react'
import { useLiveblocksExtension } from "@liveblocks/react-tiptap";
import { useStorage } from '@liveblocks/react/suspense'
import { useEditorStore } from '@/store/use-editor-store'
import { Threads } from '../collaboration/threads'
import { createPasteHandler } from '../utils/paste-handler'
import { useState } from 'react'
import AiPanelToggle from '../generative/ai-panel-toggle'
import { AIReviewMenu } from '../generative/ai-review-menu'
import {
	starterKitConfig,
	textStyleConfig,
	imageConfig,
	imageResizeConfig,
	tableConfig,
	textAlignConfig,
	taskListConfig,
	taskItemConfig,
	highlightConfig,
	aiHighlightConfig,
	aiGenerationConfig,
	aiCompletionConfig,
} from './configurations'


interface EditorProps {
	initialContent?: string | undefined;
}

export default function Editor({ initialContent }: EditorProps) {
	const leftMargin = useStorage((root) => root.leftMargin);
	const rightMargin = useStorage((root) => root.rightMargin);
	const [openAI, setOpenAI] = useState(false);

	const { setEditor } = useEditorStore();
	const liveblocks = useLiveblocksExtension({
		initialContent: initialContent,
		offlineSupport_experimental: true,
	});

	// Note: editor will be set during useEditor initialization
	let editorInstance: any = null;

	const editor = useEditor({
		autofocus: true,
		onCreate({ editor }) {
			editorInstance = editor;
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
			handlePaste: createPasteHandler(editorInstance),
		},
		extensions: [
			liveblocks,
			starterKitConfig,
			textAlignConfig,
			imageConfig,
			imageResizeConfig,
			tableConfig,
			textStyleConfig,
			highlightConfig,
			aiHighlightConfig,
			aiCompletionConfig,
			aiGenerationConfig,
			taskItemConfig,
			taskListConfig,
		],
		// Don't render immediately on the server to avoid SSR issues
		immediatelyRender: false,
	})

	return (
		<>
			<EditorContent editor={editor}/>
			{editor && (
				<AiPanelToggle open={openAI} onOpenChange={setOpenAI}>
					<div className="flex items-center gap-1 p-1">
						{/* You can add other formatting buttons here */}
					</div>
				</AiPanelToggle>
			)}
			{editor && <AIReviewMenu />}
			<Threads editor={editor} />
		</>
	)
}
