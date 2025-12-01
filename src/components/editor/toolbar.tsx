"use client";

import { Fragment, useState } from 'react';
import { cn } from '@/lib/utils';
import { useEditorStore } from '@/store/use-editor-store';
import { AlignCenterIcon, AlignJustifyIcon, AlignLeft, AlignLeftIcon, AlignRightIcon, BoldIcon, ChevronDownIcon, HighlighterIcon, ImageIcon, ItalicIcon, Link2Icon, ListCollapseIcon, ListIcon, ListTodoIcon, LucideIcon, MessageSquarePlusIcon, MinusIcon, PlusIcon, PrinterIcon, Redo2Icon, RemoveFormattingIcon, SearchIcon, SpellCheckIcon, StrikethroughIcon, UnderlineIcon, Undo2Icon, UploadIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Level } from '@tiptap/extension-heading';
import { type ColorResult, CirclePicker } from 'react-color';
import { Input } from '@/components/ui/input';
import { Button } from '../ui/button';


interface ToolbarButtonProps {
  onClick?: () => void;
  isActive?: boolean;
  icon: LucideIcon;
  tooltip?: string;
}

function ToolbarButtonComponent({ onClick, isActive, icon: Icon, tooltip }: ToolbarButtonProps) {
	const button = (
		<button
			type="button"
			onClick={onClick}
			aria-label={tooltip}
			className={cn(
				"text-sm h-7 min-w-7 flex items-center justify-center rounded-sm hover:bg-neutral-200/80",
				isActive && "bg-neutral-200/80"
			)}
		>
			<Icon className="size-4" />
		</button>
	);

	return (
		<Tooltip>
			<TooltipTrigger asChild>{button}</TooltipTrigger>
			<TooltipContent sideOffset={2} side="bottom">{tooltip}</TooltipContent>
		</Tooltip>
	);
}

function FontSizeButton() {
	const { editor } = useEditorStore();

	const currentFontSize = editor?.getAttributes("textStyle").fontSize
		? editor?.getAttributes("textStyle").fontSize.replace("px", "")
		: "16";
	
	const [fontSize, setFontSize] = useState(currentFontSize); 
	const [inputValue, setInputValue] = useState(fontSize);
	const [isEditing, setIsEditing] = useState(false);

	const updateFontSize = (size: string) => {
		const numericSize = parseInt(size, 10);
		if (!isNaN(numericSize) && numericSize > 0) {
			editor?.chain().focus().setFontSize(numericSize + "px").run();
			setFontSize(size);
			setInputValue(size);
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
			editor?.commands.focus();
		} else if (e.key === "Escape") {
			e.preventDefault();
			setInputValue(fontSize);
			setIsEditing(false);
			editor?.commands.focus();
		}
	};

	const increment = () => {
		const newSize = parseInt(fontSize) + 1;
		updateFontSize(newSize.toString());
	};

	const decrement = () => {
		const newSize = parseInt(fontSize) - 1;
		if (newSize > 0) {
			updateFontSize(newSize.toString());
		}
	};

	return (
		<div className='flex items-center gap-x-0.5'>
			<button
				type="button"
				onClick={decrement}
				className={cn(
					"h-7 w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80"
				)}>
				<MinusIcon className="size-4" />
			</button>
			{isEditing ? (
				<input
					type="text"
					value={inputValue}
					onChange={handleInputChange}
					onBlur={handleInputBlur}
					onKeyDown={handleKeyDown}
					autoFocus
					className="h-7 w-10 text-sm text-center rounded-sm border border-neutral-400 px-1 bg-transparent focus:outline-none focus:ring-0"
				/>
			) : (
				<button
					type="button"
					onClick={() => {
						setIsEditing(true);
						setFontSize(currentFontSize); 
					}}
					className={cn(
						"h-7 w-10 text-sm text-center shrink-0 border border-neutral-400 rounded-sm bg-transparent cursor-text"
					)}>
					{currentFontSize}
				</button>
			)}
			<button
				type="button"
				onClick={increment}
				className={cn(
					"h-7 w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80"
				)}>
				<PlusIcon className="size-4" />
			</button>
		</div>
	);
}


function LineHeightButton() {
	const { editor } = useEditorStore();

	const lineHeights = [
		{ label: "Default", value: "normal" },
		{ label: "Single", value: "1.0" },
		{ label: "1.15", value: "1.15" },
		{ label: "1.5", value: "1.5" },
		{ label: "Double", value: "2.0" },
	];
		
	return (
		<DropdownMenu>
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
							)}>
							<ListCollapseIcon className="size-4" />
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Line height</TooltipContent>
			</Tooltip>
			<DropdownMenuContent className="p-2.5">
				{lineHeights.map(({ label, value }) => (
					<button
						className={cn(
							"flex w-full items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",
							editor?.isActive('textStyle', { lineHeight: value }) && "bg-neutral-200/80"
						)}
						key={value}
						onClick={() => editor?.chain().focus().toggleTextStyle({ lineHeight: value }).run()}
					>
						{label}
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}


function AlignButton() {
	const { editor } = useEditorStore();

	const alignments = [
		{ label: "Left", value: "left", icon: AlignLeftIcon },
		{ label: "Center", value: "center", icon: AlignCenterIcon },
		{ label: "Right", value: "right", icon: AlignRightIcon },
		{ label: "Justify", value: "justify", icon: AlignJustifyIcon },
	];
	return (
		<DropdownMenu>
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
							)}>
							<AlignLeftIcon className="size-4" />
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Alignment</TooltipContent>
			</Tooltip>
			<DropdownMenuContent className="p-2.5">
				{alignments.map(({ label, value, icon: Icon }) => (
					<button
						className={cn(
							"flex w-full items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",
							editor?.isActive({ textAlign: value }) && "bg-neutral-200/80"
						)}
						key={value}
						onClick={() => editor?.chain().focus().setTextAlign(value).run()}
					>
						<Icon className="size-4 mr-2" />
						{label}
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}


function ListButton() {
	const { editor } = useEditorStore();

	const lists = [
		{
			label: "Bullet List",
			icon: ListIcon,
			isActive: () => editor?.isActive('bulletList') || false,
			onClick: () => {
				editor?.chain().focus().toggleBulletList().run();
			}
		},
		{
			label: "Ordered List",
			icon: ListTodoIcon,
			isActive: () => editor?.isActive('orderedList') || false,
			onClick: () => {
				editor?.chain().focus().toggleOrderedList().run();
			}
		}
	];
	return (
		<DropdownMenu>
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
							)}>
							<ListIcon className="size-4" />
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Lists</TooltipContent>
			</Tooltip>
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


function ImageButton() {
	const { editor } = useEditorStore();
	const [imageUrl, setImageUrl] = useState("");
	const [isDialogOpen, setIsDialogOpen] = useState(false);

	const onChange = (src: string) => {
		editor?.chain().focus().setImage({ src }).run();
		// setImageUrl("");
	};

	const onUpload = () => {
		const input = document.createElement("input");
		input.type = "file";
		input.accept = "image/*";
		input.onchange = (e) => {
			const file = (e.target as HTMLInputElement).files?.[0];
			if (file) {
				const imageUrl = URL.createObjectURL(file);
				onChange(imageUrl);
			}
		};
		input.click();
	};

	const handleImageUrlSubmit = () => {
		if (imageUrl) {
			onChange(imageUrl);
			setImageUrl("");
			setIsDialogOpen(false);
		}
	};

	return (
		<>
			<DropdownMenu>
				<Tooltip>
					<TooltipTrigger asChild>
						<DropdownMenuTrigger asChild>
							<button
								type="button"
								className={cn(
									"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
								)}>
								<ImageIcon className="size-4" />
							</button>
						</DropdownMenuTrigger>
					</TooltipTrigger>
					<TooltipContent sideOffset={2} side="bottom">Image</TooltipContent>
				</Tooltip>
				<DropdownMenuContent className="p-2.5 flex flex-col items-start gap-x-2">
					<DropdownMenuItem className="w-full" onClick={() => onUpload()}>
						<UploadIcon className="size-4 mr-2" />
						Upload
					</DropdownMenuItem>
					<DropdownMenuItem onClick={() => setIsDialogOpen(true)}>
						<SearchIcon className="size-4 mr-2" />
						Paste image URL
					</DropdownMenuItem>

				</DropdownMenuContent>
			</DropdownMenu>

			<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Insert Image URL</DialogTitle>
					</DialogHeader>
					<DialogHeader>
						<Input
							type="text"
							value={imageUrl}
							onChange={(e) => setImageUrl(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter") {
									handleImageUrlSubmit();
								}
							}}
							placeholder="https://example.com/image.png"
						/>
					</DialogHeader>
					<DialogFooter>
						<Button variant="secondary" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
						<Button onClick={handleImageUrlSubmit}>Insert Image</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

		</>
	);
};


function LinkButton() {
	const { editor } = useEditorStore();

	const [value, setValue] = useState("");

	const onChange = (href: string) => {
		editor?.chain().focus().extendMarkRange('link').setLink({ href }).run();
		setValue("");
	};
	return (
		<DropdownMenu onOpenChange={ (open) => {
			if (open) {
				setValue (editor?.getAttributes ("link").href || "");
			}
		}}>
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
							)}>
							<Link2Icon className="size-4" />
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Link</TooltipContent>
			</Tooltip>
			<DropdownMenuContent className="p-2.5 flex items-center gap-x-2">
					<Input
						type="text"
						value={value}
						onChange={(e) => setValue(e.target.value)}
						placeholder="https://example.com"
					/>
					<Button onClick={() => onChange(value)}>
						Apply
					</Button>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};

function TextColorButton() {
	const { editor } = useEditorStore();

	const value = editor?.getAttributes("textStyle").color || "#000000";

	const onChange = (color: ColorResult) => {
		editor?.chain().focus().setColor(color.hex).run();
	};
	return (
		<DropdownMenu>
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
							)}>
							<span className="text-sm">A</span>
							<div className="h-0.5 w-full" style={{ backgroundColor: value }}></div>
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Text color</TooltipContent>
			</Tooltip>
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
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
							)}>
							<HighlighterIcon className="size-4" />
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Highlight</TooltipContent>
			</Tooltip>
			<DropdownMenuContent className="p-2.5">
				<CirclePicker color={value} onChange={onChange} />
			</DropdownMenuContent>
		</DropdownMenu>
	);
}


function HeadingLevelButton() {
	const { editor } = useEditorStore();

	const headings = [
		{ label: "Normal", value: 0, fontSize: "16px" },
		{ label: "Heading 1", value: 1, fontSize: "32px" },
		{ label: "Heading 2", value: 2, fontSize: "24px" },
		{ label: "Heading 3", value: 3, fontSize: "20px" },
		{ label: "Heading 4", value: 4, fontSize: "18px" },
		{ label: "Heading 5", value: 5, fontSize: "16px" },
	]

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
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 min-w-7 shrink-0 flex items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"
							)}>
							<span className="truncate">
								{getCurrentHeading()}
							</span>
							<ChevronDownIcon className="ml-2 size-4 shrink-0" />
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Heading</TooltipContent>
			</Tooltip>
			<DropdownMenuContent className="p-1 flex flex-col gap-y-1">
				{headings.map(({ label, value, fontSize }) => (
					<button
						onClick={() => {
							if (value === 0) {
								editor?.chain().focus().setParagraph().run();
							} else {
								editor?.chain().focus().toggleHeading({ level: value as Level }).run();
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



function FontFamilyButton() {
	const { editor } = useEditorStore();
	const fonts = [
		{ label: "Arial", value: "Arial" },
		{ label: 'Times New Roman', value: 'Times New Roman' },
		{ label: 'Courier New', value: 'Courier New' },
		{ label: 'Georgia', value: 'Georgia' }
	];
	return (
		<DropdownMenu>
			<Tooltip>
				<TooltipTrigger asChild>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							className={cn(
								"h-7 w-[120px] shrink-0 flex items-center justify-between rounded-sm hover:bg-neutral-200/80 px-1.5 overflow-hidden text-sm"
							)}>
							<span className="truncate">
								{editor?.getAttributes("textStyle").fontFamily || "Arial"}
							</span>
							<ChevronDownIcon className="ml-2 size-4 shrink-0" />
						</button>
					</DropdownMenuTrigger>
				</TooltipTrigger>
				<TooltipContent sideOffset={2} side="bottom">Font family</TooltipContent>
			</Tooltip>
			<DropdownMenuContent className="p-1 flex flex-col gap-y-1">
				{fonts.map(({ label, value }) => (
					<button
						onClick={() => editor?.chain().focus().setFontFamily(value).run()}
						key={value}
						className={cn(
							"flex items-center gap-x-2 px-2 py-1 rounded-sm hover:bg-neutral-200/80",
							editor?.getAttributes("textStyle").fontFamily === value && "bg-neutral-200/80"
						)}
						style={{ fontFamily: value }}
					>
						<span className="text-sm">{label}</span>
					</button>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
};


export default function Toolbar() {
	const { editor } = useEditorStore();

	const sections: {
		label: string,
		icon: LucideIcon,
		onClick: () => void,
		isActive?: boolean,
		tooltip?: string,
	}[][] = [
		[
			{
				label: "Undo",
				icon: Undo2Icon,
				tooltip: "Undo",
				onClick: () => {
					editor?.chain().focus().undo().run();
				},
			},
			{
				label: "Redo",
				icon: Redo2Icon,
				tooltip: "Redo",
				onClick: () => {
					editor?.chain().focus().redo().run();
				},
			},
			{
				label: "Print",
				icon: PrinterIcon,
				tooltip: "Print",
				onClick: () => {
					window.print();
				},
			},
			{
				label: "Spell Check",
				icon: SpellCheckIcon,
				onClick: () =>{
					const current = editor?.view.dom.getAttribute("spellcheck");
					editor?.view.dom.setAttribute("spellcheck", current === "false" ? "true" : "false");
				},
			}
		],
		[
			{
				label: "Bold",
				icon: BoldIcon,
				onClick: () => {
					editor?.chain().focus().toggleBold().run();
				},
				isActive: editor?.isActive('bold') || false,
			},
			{
				label: "Italic",
				icon: ItalicIcon,
				onClick: () => {
					editor?.chain().focus().toggleItalic().run();
				},
				isActive: editor?.isActive('italic') || false,
			},
			{
				label: "Underline",
				icon: UnderlineIcon,
				onClick: () => {
					editor?.chain().focus().toggleUnderline().run();
				},
				isActive: editor?.isActive('underline') || false,
			},
			{
				label: "Strikethrough",
				icon: StrikethroughIcon,
				onClick: () => {
					editor?.chain().focus().toggleStrike().run();
				},
				isActive: editor?.isActive('strike') || false,
			},
		],
		[
			{
				label: "Comment",
				icon: MessageSquarePlusIcon,
				onClick: () => {
					editor?.chain().focus().addPendingComment().run();
				},
				isActive: editor?.isActive('liveblocksCommentMark') || false,
			},
			{
				label: "List Todo",
				icon: ListTodoIcon,
				onClick: () => {
					editor?.chain().focus().toggleTaskList().run();
				},
				isActive: editor?.isActive('taskList') || false,
			},
			{
				label: "Remove Formatting",
				icon: RemoveFormattingIcon,
				onClick: () => {
					editor?.chain().focus().unsetAllMarks().run();
				},
			},
		]
	]
  return (
	<div className="bg-muted px-2.5 py-0.5 rounded-full min-h-[10] flex items-center gap-x-0.5 overflow-x-auto">
		{sections.map((group, index) => (
			<Fragment key={index}>

				{group.map((item) => (
					<ToolbarButtonComponent
						key={item.label}
						onClick={item.onClick}
						isActive={item.isActive}
						icon={item.icon}
						tooltip={item.tooltip ?? item.label}
					/>
				))}

				{index < sections.length - 1 && (
					<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />
					)}
				</Fragment>
			))}
			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />
			<FontFamilyButton />

			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />
			<HeadingLevelButton />

			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />
			<FontSizeButton />

			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />
			<TextColorButton />
			<HighlightColorButton />

			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />
			<LinkButton />
			<ImageButton />

			<Separator orientation="vertical" className="mx-1 bg-neutral-300 data-[orientation=vertical]:h-5" />
			<AlignButton />
			<ListButton />
			<LineHeightButton />
	</div>
  )
}

