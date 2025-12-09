"use client";

import { cn } from '@/lib/utils';
import { ListIcon, ListTodoIcon } from 'lucide-react';
import { useEditorStore } from '@/store/use-editor-store';
import { DropdownTriggerWithTooltip } from '@/components/ui/dropdown-trigger-with-tooltip';
import { DropdownMenu, DropdownMenuContent } from '@/components/ui/dropdown-menu';
import { toggleBulletList, toggleOrderedList } from '@/components/editor/commands';

export function ListsSection() {
	const { editor } = useEditorStore();

	const lists = [
		{
			label: "Bullet List",
			icon: ListIcon,
			isActive: () => editor?.isActive('bulletList') || false,
			onClick: toggleBulletList
		},
		{
			label: "Ordered List",
			icon: ListTodoIcon,
			isActive: () => editor?.isActive('orderedList') || false,
			onClick: toggleOrderedList
		}
	];

	return (
		<DropdownMenu>
			<DropdownTriggerWithTooltip tooltip="Lists">
				<button
					type="button"
					className={cn(
						"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
					)}>
					<ListIcon className="size-4" />
				</button>
			</DropdownTriggerWithTooltip>
			<DropdownMenuContent className="p-2.5">
				{lists.map(({ label, icon: Icon, onClick, isActive }) => (
					<button
						className={cn(
							"flex w-full items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",
							isActive() && "bg-neutral-200/80"
						)}
						key={label}
						onClick={onClick}
					>
						<Icon className="size-4 mr-2" />
						<span className="text-sm">{label}</span>
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
