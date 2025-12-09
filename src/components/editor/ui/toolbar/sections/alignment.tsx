"use client";

import { cn } from '@/lib/utils';
import { AlignCenterIcon, AlignJustifyIcon, AlignLeftIcon, AlignRightIcon } from 'lucide-react';
import { useEditorStore } from '@/store/use-editor-store';
import { DropdownTriggerWithTooltip } from '@/components/ui/dropdown-trigger-with-tooltip';
import { DropdownMenu, DropdownMenuContent } from '@/components/ui/dropdown-menu';
import { setTextAlign, type TextAlignment } from '@/components/editor/commands';

export function AlignmentSection() {
	const { editor } = useEditorStore();

	const alignments: Array<{ label: string; value: TextAlignment; icon: typeof AlignLeftIcon }> = [
		{ label: "Left", value: "left", icon: AlignLeftIcon },
		{ label: "Center", value: "center", icon: AlignCenterIcon },
		{ label: "Right", value: "right", icon: AlignRightIcon },
		{ label: "Justify", value: "justify", icon: AlignJustifyIcon },
	];

	return (
		<DropdownMenu>
			<DropdownTriggerWithTooltip tooltip="Alignment">
				<button
					type="button"
					className={cn(
						"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
					)}>
					<AlignLeftIcon className="size-4" />
				</button>
			</DropdownTriggerWithTooltip>
			<DropdownMenuContent className="p-2.5">
				{alignments.map(({ label, value, icon: Icon }) => (
					<button
						className={cn(
							"flex w-full items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",
							editor?.isActive({ textAlign: value }) && "bg-neutral-200/80"
						)}
						key={value}
						onClick={() => setTextAlign(value)}
					>
						<Icon className="size-4 mr-2" />
						{label}
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
