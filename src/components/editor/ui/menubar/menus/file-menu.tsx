"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";

import { toast } from "sonner";
import {
	MenubarMenu,
	MenubarTrigger,
	MenubarContent,
	MenubarItem,
	MenubarSeparator,
	MenubarSub,
	MenubarSubTrigger,
	MenubarSubContent,
} from "@/components/ui/menubar";
import { RemoveDialog } from "../../dialogs/remove-dialog";
import { RenameDialog } from "../../dialogs/rename-dialog";
import {
	FileIcon,
	FileJsonIcon,
	FilePenIcon,
	FilePlus,
	FileTextIcon,
	FolderOpen,
	PrinterIcon,
	TrashIcon,
} from "lucide-react";
import { BsFilePdf, BsFiletypeHtml } from "react-icons/bs";
import { useEditorStore } from "@/store/use-editor-store";
import { saveAsJSON, saveAsHTML, saveAsText, printDocument } from "../../../utils/export-handlers";

import { Doc } from "../../../../../../convex/_generated/dataModel";
import { api } from "../../../../../../convex/_generated/api";

interface FileMenuProps {
	documentData: Doc<"documents">;
}

export function FileMenu({ documentData }: FileMenuProps) {
	const router = useRouter();
	const { editor } = useEditorStore();
	const mutation = useMutation(api.documents.create);

	const onNewDocument = async () => {
		try {
			const id = await mutation({ title: "Untitled Document", initialContent: "" });
			router.push(`/documents/${id}`);
		} catch (error) {
			toast.error("Something went wrong");
		}
	};

	return (
		<MenubarMenu>
			<MenubarTrigger className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
				File
			</MenubarTrigger>
			<MenubarContent className="print:hidden">
				<MenubarItem onClick={onNewDocument}>
					<FilePlus className="mr-2 h-4 w-4" />
					New
				</MenubarItem>
				<MenubarItem>
					<FolderOpen className="mr-2 h-4 w-4" />
					Open
				</MenubarItem>
				<RenameDialog documentId={documentData._id} initialTitle={documentData.title}>
					<MenubarItem
						onClick={(e) => e.stopPropagation()}
						onSelect={(e) => e.preventDefault()}
					>
						<FilePenIcon className="mr-2 h-4 w-4" />
						Rename
					</MenubarItem>
				</RenameDialog>
				<RemoveDialog documentId={documentData._id}>
					<MenubarItem
						onClick={(e) => e.stopPropagation()}
						onSelect={(e) => e.preventDefault()}
					>
						<TrashIcon className="mr-2 h-4 w-4" />
						Remove
					</MenubarItem>
				</RemoveDialog>
				<MenubarSeparator />
				<MenubarSub>
					<MenubarSubTrigger>
						<FileIcon className="size-4 mr-2" />
						Save
					</MenubarSubTrigger>
					<MenubarSubContent>
						<MenubarItem onClick={() => saveAsJSON(editor, documentData.title)}>
							<FileJsonIcon className="size-4 mr-2" />
							JSON
						</MenubarItem>
						<MenubarItem onClick={() => saveAsHTML(editor, documentData.title)}>
							<BsFiletypeHtml className="size-4 mr-2" />
							HTML
						</MenubarItem>
						<MenubarItem onClick={() => printDocument()}>
							<BsFilePdf className="size-4 mr-2" />
							PDF
						</MenubarItem>
						<MenubarItem onClick={() => saveAsText(editor, documentData.title)}>
							<FileTextIcon className="size-4 mr-2" />
							Text
						</MenubarItem>
					</MenubarSubContent>
				</MenubarSub>
				<MenubarSeparator />
				<MenubarItem onClick={() => printDocument()}>
					<PrinterIcon className="size-4 mr-2" />
					Print <span className="ml-auto text-xs text-muted-foreground">⌘P</span>
				</MenubarItem>
			</MenubarContent>
		</MenubarMenu>
	);
}
