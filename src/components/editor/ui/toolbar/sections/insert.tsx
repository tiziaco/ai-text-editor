"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ImageIcon, Link2Icon, SearchIcon, UploadIcon } from 'lucide-react';
import { DropdownTriggerWithTooltip } from '@/components/ui/dropdown-trigger-with-tooltip';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { setImage, setLink, getLinkHref } from '@/components/editor/commands';

function ImageButton() {
	const [imageUrl, setImageUrl] = useState("");
	const [isDialogOpen, setIsDialogOpen] = useState(false);

	const onChange = (src: string) => {
		setImage(src);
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
				<DropdownTriggerWithTooltip tooltip="Image">
					<button
						type="button"
						className={cn(
							"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
						)}>
						<ImageIcon className="size-4" />
					</button>
				</DropdownTriggerWithTooltip>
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
}

function LinkButton() {
	const [value, setValue] = useState("");

	const onChange = (href: string) => {
		setLink(href);
		setValue("");
	};
	
	return (
		<DropdownMenu onOpenChange={(open) => {
			if (open) {
				setValue(getLinkHref());
			}
		}}>
			<DropdownTriggerWithTooltip tooltip="Link">
				<button
					type="button"
					className={cn(
						"h-7 w-7 shrink-0 flex flex-col items-center justify-center rounded-sm hover:bg-neutral-200/80 px-1.5"
					)}>
					<Link2Icon className="size-4" />
				</button>
			</DropdownTriggerWithTooltip>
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
}

export function InsertSection() {
	return (
		<>
			<LinkButton />
			<ImageButton />
		</>
	);
}
