"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDownIcon, ListCollapseIcon, MinusIcon, PlusIcon } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { DropdownTriggerWithTooltip } from '@/components/ui/dropdown-trigger-with-tooltip';
import { DropdownMenu, DropdownMenuContent } from '@/components/ui/dropdown-menu';
import { useEditorStore } from '@/store/use-editor-store';
import { setFontSize, setFontFamily, setLineHeight, focusEditor } from '@/components/editor/commands';

function FontSizeButton() {
	const { editor } = useEditorStore();

	const currentFontSize = editor?.getAttributes("textStyle").fontSize
		? editor?.getAttributes("textStyle").fontSize.replace("px", "")
		: "16";

	const [inputValue, setInputValue] = useState(currentFontSize);
	const [isEditing, setIsEditing] = useState(false);

	const updateFontSize = (size: string) => {
		const numericSize = parseInt(size, 10);
		if (!isNaN(numericSize) && numericSize > 0) {
			setFontSize(numericSize + "px");
			setIsEditing(false);
		}
	};

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setInputValue(e.target.value);
	};

	const handleInputBlur = () => {
		updateFontSize(inputValue);
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			e.preventDefault();
			updateFontSize(inputValue);
			focusEditor();
		} else if (e.key === "Escape") {
			e.preventDefault();
			setInputValue(currentFontSize);
			setIsEditing(false);
			focusEditor();
		}
	};

	const increment = () => {
		const newSize = parseInt(currentFontSize) + 1;
		updateFontSize(newSize.toString());
	};

	const decrement = () => {
		const newSize = parseInt(currentFontSize) - 1;
		if (newSize > 0) {
			updateFontSize(newSize.toString());
		}
	};

	return (
		<div className='flex items-center gap-x-0.5'>
			<Tooltip>
				<TooltipTrigger asChild>
					<button
						type="button"
						onClick={decrement}
						aria-label="Decrease font size"
						className={cn(
							"h-7 w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80"
						)}>
						<MinusIcon className="size-4" />
					</button>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Decrease</TooltipContent>
			</Tooltip>
			{isEditing ? (
				<Tooltip>
					<TooltipTrigger asChild>
						<input
							type="text"
							value={inputValue}
							onChange={handleInputChange}
							onBlur={handleInputBlur}
							onKeyDown={handleKeyDown}
							autoFocus
							aria-label="Edit font size"
							className="h-7 w-10 text-sm text-center rounded-sm border border-neutral-400 px-1 bg-transparent focus:outline-none focus:ring-0"
						/>
					</TooltipTrigger>
					<TooltipContent sideOffset={2} side="bottom">Edit font size</TooltipContent>
				</Tooltip>
			) : (
				<Tooltip>
					<TooltipTrigger asChild>
						<button
							type="button"
							onClick={() => {
								setIsEditing(true);
								setInputValue(currentFontSize);
							}}
							aria-label="Font size"
							className={cn(
								"h-7 w-10 text-sm text-center shrink-0 border border-neutral-400 rounded-sm bg-transparent cursor-text"
							)}>
							{currentFontSize}
						</button>
					</TooltipTrigger>
					<TooltipContent sideOffset={2} side="bottom">Font size</TooltipContent>
				</Tooltip>
			)}
			<Tooltip>
				<TooltipTrigger asChild>
					<button
						type="button"
						onClick={increment}
						aria-label="Increase font size"
						className={cn(
							"h-7 w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80"
						)}>
						<PlusIcon className="size-4" />
					</button>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Increase</TooltipContent>
			</Tooltip>
		</div>
	);
}

function FontFamilyButton() {
	const { editor } = useEditorStore();

	const fonts = [
		{ label: "Arial", value: "Arial" },
		{ label: 'Times New Roman', value: 'Times New Roman' },
		{ label: 'Courier New', value: 'Courier New' },
		{ label: 'Georgia', value: 'Georgia' }
	];
	
	const currentFontFamily = editor?.getAttributes("textStyle").fontFamily || "Arial";
	
	return (
		<DropdownMenu>
			<DropdownTriggerWithTooltip tooltip="Font family">
				<button
					type="button"
					className={cn(
						"h-7 w-[120px] shrink-0 flex items-center justify-between rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"
					)}>
					<span className="truncate">
						{currentFontFamily}
					</span>
					<ChevronDownIcon className="ml-2 size-4 shrink-0" />
				</button>
			</DropdownTriggerWithTooltip>
			<DropdownMenuContent className="p-1 flex flex-col gap-y-1">
				{fonts.map(({ label, value }) => (
					<button
						onClick={() => setFontFamily(value)}
						key={value}
						className={cn(
							"flex items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",
							currentFontFamily === value && "bg-neutral-200/80"
						)}
						style={{ fontFamily: value }}
					>
						<span className="text-sm">{label}</span>
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function LineHeightButton() {
	const lineHeights = [
		{ label: "Default", value: "normal" },
		{ label: "Single", value: "1.0" },
		{ label: "1.15", value: "1.15" },
		{ label: "1.5", value: "1.5" },
		{ label: "Double", value: "2.0" },
	];

	return (
		<DropdownMenu>
			<DropdownTriggerWithTooltip tooltip="Line height">
				<button
					type="button"
					className={cn(
						"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
					)}>
					<ListCollapseIcon className="size-4" />
				</button>
			</DropdownTriggerWithTooltip>
			<DropdownMenuContent className="p-2.5">
				{lineHeights.map(({ label, value }) => (
					<button
						className={cn(
							"flex w-full items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80"
						)}
						key={value}
						onClick={() => setLineHeight(value)}
					>
						{label}
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

export function TextStyleSection() {
	return (
		<>
			<FontFamilyButton />
			<FontSizeButton />
			<LineHeightButton />
		</>
	);
}
