"use client";

import { Menubar } from "@/components/ui/menubar";
import { Doc } from "../../../../../convex/_generated/dataModel";
import { FileMenu } from "./menus/file-menu";
import { EditMenu } from "./menus/edit-menu";
import { InsertMenu } from "./menus/insert-menu";
import { FormatMenu } from "./menus/format-menu";

interface MenubarWrapperProps {
	documentData: Doc<"documents">;
}

export function MenubarWrapper({ documentData }: MenubarWrapperProps) {
	return (
		<Menubar className="border-none bg-transparent shadow-none h-auto p-0">
			<FileMenu documentData={documentData} />
			<EditMenu />
			<InsertMenu />
			<FormatMenu />
		</Menubar>
	);
}
