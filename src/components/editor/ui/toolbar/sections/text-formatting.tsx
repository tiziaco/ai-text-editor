"use client";

import { BoldIcon, ItalicIcon, UnderlineIcon, StrikethroughIcon, RemoveFormattingIcon, MessageSquarePlusIcon, ListTodoIcon } from 'lucide-react';
import { ToolbarButton } from '../toolbar-button';
import { useEditorStore } from '@/store/use-editor-store';
import {
	toggleBold,
	toggleItalic,
	toggleUnderline,
	toggleStrike,
	unsetAllMarks,
	toggleTaskList,
	addPendingComment,
} from '@/components/editor/commands';

export function TextFormattingSection() {
	const { editor } = useEditorStore();

	return (
		<>
			<ToolbarButton
				tooltip="Bold"
				icon={BoldIcon}
				onClick={toggleBold}
				isActive={editor?.isActive('bold')}
			/>
			<ToolbarButton
				tooltip="Italic"
				icon={ItalicIcon}
				onClick={toggleItalic}
				isActive={editor?.isActive('italic')}
			/>
			<ToolbarButton
				tooltip="Underline"
				icon={UnderlineIcon}
				onClick={toggleUnderline}
				isActive={editor?.isActive('underline')}
			/>
			<ToolbarButton
				tooltip="Strikethrough"
				icon={StrikethroughIcon}
				onClick={toggleStrike}
				isActive={editor?.isActive('strike')}
			/>
			<ToolbarButton
				tooltip="Comment"
				icon={MessageSquarePlusIcon}
				onClick={addPendingComment}
				isActive={editor?.isActive('liveblocksCommentMark')}
			/>
			<ToolbarButton
				tooltip="Task List"
				icon={ListTodoIcon}
				onClick={toggleTaskList}
				isActive={editor?.isActive('taskList')}
			/>
			<ToolbarButton
				tooltip="Remove Formatting"
				icon={RemoveFormattingIcon}
				onClick={unsetAllMarks}
			/>
		</>
	);
}
