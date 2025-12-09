"use client";

import { useEditorStore } from "@/store/use-editor-store";
import {
	MenubarMenu,
	MenubarTrigger,
	MenubarContent,
	MenubarSub,
	MenubarSubTrigger,
	MenubarSubContent,
	MenubarItem,
} from "@/components/ui/menubar";
import { Table } from "lucide-react";

export function InsertMenu() {
	const { editor } = useEditorStore();

	const insertTable = ({ rows, cols }: { rows: number; cols: number }) => {
		if (!editor) return;
		editor.chain().focus().insertTable({ rows, cols, withHeaderRow: false }).run();
	};

	return (
		<MenubarMenu>
			<MenubarTrigger className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
				Insert
			</MenubarTrigger>
			<MenubarContent>
				<MenubarSub>
					<MenubarSubTrigger>
						<Table className="size-4 mr-2" />
						Table
					</MenubarSubTrigger>
					<MenubarSubContent>
						<MenubarItem onClick={() => insertTable({ rows: 1, cols: 1 })}>
							1 x 1
						</MenubarItem>
						<MenubarItem onClick={() => insertTable({ rows: 1, cols: 2 })}>
							1 x 2
						</MenubarItem>
						<MenubarItem onClick={() => insertTable({ rows: 2, cols: 1 })}>
							2 x 1
						</MenubarItem>
						<MenubarItem onClick={() => insertTable({ rows: 2, cols: 2 })}>
							2 x 2
						</MenubarItem>
					</MenubarSubContent>
				</MenubarSub>
			</MenubarContent>
		</MenubarMenu>
	);
}
