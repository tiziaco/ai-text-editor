"use client";

import { cn } from '@/lib/utils';
import { ChevronDownIcon } from 'lucide-react';
import { Level } from '@tiptap/extension-heading';
import { useEditorStore } from '@/store/use-editor-store';
import { DropdownTriggerWithTooltip } from '@/components/ui/dropdown-trigger-with-tooltip';
import { DropdownMenu, DropdownMenuContent } from '@/components/ui/dropdown-menu';
import { setHeading, setParagraph } from '@/components/editor/commands';

export function HeadingsSection() {
	const { editor } = useEditorStore();

	const headings = [
		{ label: "Normal", value: 0, fontSize: "16px" },
		{ label: "Heading 1", value: 1, fontSize: "32px" },
		{ label: "Heading 2", value: 2, fontSize: "24px" },
		{ label: "Heading 3", value: 3, fontSize: "20px" },
		{ label: "Heading 4", value: 4, fontSize: "18px" },
		{ label: "Heading 5", value: 5, fontSize: "16px" },
	];

	const getCurrentHeading = () => {
		for (let level = 1; level <= 5; level++) {
			if (editor?.isActive("heading", { level })) {
				return `Heading ${level}`;
			}
		}
		return "Normal text";
	};

	return (
		<DropdownMenu>
			<DropdownTriggerWithTooltip tooltip="Heading">
				<button
					type="button"
					className={cn(
						"h-7 w-[120px] shrink-0 flex items-center justify-between rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"
					)}>
					<span className="truncate">
						{getCurrentHeading()}
					</span>
					<ChevronDownIcon className="ml-2 size-4 shrink-0" />
				</button>
			</DropdownTriggerWithTooltip>
			<DropdownMenuContent className="p-1 flex flex-col gap-y-1">
				{headings.map(({ label, value, fontSize }) => (
					<button
						onClick={() => {
							if (value === 0) {
								setParagraph();
							} else {
								setHeading(value as Level);
							}
						}}
						key={value}
						className={cn(
							"flex items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",
							(editor?.isActive("heading", { level: value }) ||
								(value === 0 && !editor?.isActive("heading"))) &&
								"bg-neutral-200/80"
						)}
						style={{ fontSize }}
					>
						<span className="text-sm">{label}</span>
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
