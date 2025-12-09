"use client";

import {
	MenubarMenu,
	MenubarTrigger,
	MenubarContent,
	MenubarItem,
} from "@/components/ui/menubar";
import { Redo2Icon, Undo2Icon } from "lucide-react";
import { undo, redo } from "@/components/editor/commands";

export function EditMenu() {
	return (
		<MenubarMenu>
			<MenubarTrigger className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
				Edit
			</MenubarTrigger>
			<MenubarContent className="print:hidden">
				<MenubarItem onClick={undo}>
					<Undo2Icon className="size-4 mr-2" />
					Undo <span className="ml-auto text-xs text-muted-foreground">⌘Z</span>
				</MenubarItem>
				<MenubarItem onClick={redo}>
					<Redo2Icon className="size-4 mr-2" />
					Redo <span className="ml-auto text-xs text-muted-foreground">⌘Y</span>
				</MenubarItem>
			</MenubarContent>
		</MenubarMenu>
	);
}
