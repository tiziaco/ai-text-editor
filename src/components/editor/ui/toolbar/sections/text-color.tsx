"use client";

import { cn } from '@/lib/utils';
import { useEditorStore } from '@/store/use-editor-store';
import { HighlighterIcon } from 'lucide-react';
import { type ColorResult, CirclePicker } from 'react-color';
import { DropdownTriggerWithTooltip } from '@/components/ui/dropdown-trigger-with-tooltip';
import { DropdownMenu, DropdownMenuContent } from '@/components/ui/dropdown-menu';

function TextColorButton() {
	const { editor } = useEditorStore();

	const value = editor?.getAttributes("textStyle").color || "#000000";

	const onChange = (color: ColorResult) => {
		editor?.chain().focus().setColor(color.hex).run();
	};
	return (
		<DropdownMenu>
			<DropdownTriggerWithTooltip tooltip="Text color">
				<button
					type="button"
					className={cn(
						"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
					)}>
					<span className="text-sm">A</span>
					<div className="h-0.5 w-full" style={{ backgroundColor: value }}></div>
				</button>
			</DropdownTriggerWithTooltip>
			<DropdownMenuContent className="p-2.5">
				<CirclePicker color={value} onChange={onChange} />
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function HighlightColorButton() {
	const { editor } = useEditorStore();

	const value = editor?.getAttributes("highlight").color || "#FFFFFF";

	const onChange = (color: ColorResult) => {
		editor?.chain().focus().setHighlight({ color: color.hex }).run();
	};
	return (
		<DropdownMenu>
			<DropdownTriggerWithTooltip tooltip="Highlight">
				<button
					type="button"
					className={cn(
						"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
					)}>
					<HighlighterIcon className="size-4" />
				</button>
			</DropdownTriggerWithTooltip>
			<DropdownMenuContent className="p-2.5">
				<CirclePicker color={value} onChange={onChange} />
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

export function TextColorSection() {
	return (
		<>
			<TextColorButton />
			<HighlightColorButton />
		</>
	);
}
