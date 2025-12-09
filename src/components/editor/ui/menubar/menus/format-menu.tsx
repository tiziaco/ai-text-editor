"use client";

import {
	MenubarMenu,
	MenubarTrigger,
	MenubarContent,
	MenubarSub,
	MenubarSubTrigger,
	MenubarSubContent,
	MenubarItem,
} from "@/components/ui/menubar";
import {
	BoldIcon,
	ItalicIcon,
	StrikethroughIcon,
	TextIcon,
	UnderlineIcon,
	RemoveFormattingIcon,
} from "lucide-react";
import {
	toggleBold,
	toggleItalic,
	toggleUnderline,
	toggleStrike,
	unsetAllMarks,
} from "@/components/editor/commands";

export function FormatMenu() {
	return (
		<MenubarMenu>
			<MenubarTrigger className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
				Format
			</MenubarTrigger>
			<MenubarContent>
				<MenubarSub>
					<MenubarSubTrigger>
						<TextIcon className="size-4 mr-2" />
						Text
					</MenubarSubTrigger>
					<MenubarSubContent>
						<MenubarItem onClick={toggleBold}>
							<BoldIcon className="size-4 mr-2" />
							Bold <span className="ml-auto text-xs text-muted-foreground">⌘B</span>
						</MenubarItem>
						<MenubarItem onClick={toggleItalic}>
							<ItalicIcon className="size-4 mr-2" />
							Italic <span className="ml-auto text-xs text-muted-foreground">⌘I</span>
						</MenubarItem>
						<MenubarItem onClick={toggleUnderline}>
							<UnderlineIcon className="size-4 mr-2" />
							Underline <span className="ml-auto text-xs text-muted-foreground">⌘U</span>
						</MenubarItem>
						<MenubarItem onClick={toggleStrike}>
							<StrikethroughIcon className="size-4 mr-2" />
							<span>Strikethrough</span>
							<span className="ml-auto text-xs text-muted-foreground">⌘S</span>
						</MenubarItem>
					</MenubarSubContent>
				</MenubarSub>
				<MenubarItem onClick={unsetAllMarks}>
					<RemoveFormattingIcon className="size-4 mr-2" />
					Clear Formatting
				</MenubarItem>
			</MenubarContent>
		</MenubarMenu>
	);
}
