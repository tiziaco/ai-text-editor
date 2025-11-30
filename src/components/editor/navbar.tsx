"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import DocumentInput from "./document-input"
import { Avatars } from "./avatars"
import { Inbox } from "./inbox"

import RemoveDialog from "@/components/home/remove-dialog"; 
import RenameDialog from "@/components/home/rename-dialog";

import {
Menubar,
MenubarContent,
MenubarItem,
MenubarMenu,
MenubarSeparator,
MenubarShortcut,
MenubarSub,
MenubarSubContent,
MenubarSubTrigger,
MenubarTrigger,
} from "@/components/ui/menubar"
import {
	BoldIcon,
	FileIcon,
	FileJsonIcon,
	FilePenIcon,
	FilePlus,
	FileTextIcon,
	FolderOpen,
	ItalicIcon,
	PrinterIcon,
	Redo2Icon,
	RemoveFormattingIcon,
	StrikethroughIcon,
	Table,
	TextIcon,
	TrashIcon,
	UnderlineIcon,
	Undo2Icon,
} from "lucide-react"
import { BsFilePdf, BsFiletypeHtml } from "react-icons/bs"

import { useMutation } from "convex/react"
import { useEditorStore } from "@/store/use-editor-store"
import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"

import { Doc } from "../../../convex/_generated/dataModel";
import { api } from "../../../convex/_generated/api"
import { toast } from "sonner"


interface NavbarProps {
	data: Doc<"documents">;
}


export default function Navbar({ data }: NavbarProps) {
	const router = useRouter(); 
	const { editor } = useEditorStore()
	const mutation = useMutation(api.documents.create)

	const insertTable = ({rows, cols}: {rows: number, cols: number}) => {
		if (!editor) return
		editor.chain().focus().insertTable({rows, cols, withHeaderRow: false}).run()
	}

	const onNewDocument = async () => {
		try {
			const id = await mutation({ title: "Untitled Document", initialContent: "" })
			router.push(`/documents/${id}`)
		} catch (error) {
			toast.error("Something went wrong")
		}
	}

	const onDownload = (blob: Blob, fileName: string) => {
		const url = window.URL.createObjectURL(blob);
		const a = document.createElement('a');
		// a.style.display = 'none';
		a.href = url;
		a.download = fileName;
		// document.body.appendChild(a);
		a.click();
		window.URL.revokeObjectURL(url);
	}

	const onSaveJSON = () => {
		if (!editor) return;
		const json = editor.getJSON()
		const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
		onDownload(blob, `${data.title}.json`)
	}

	const onSaveHTML = () => {
		if (!editor) return
		const html = editor.getHTML()
		const blob = new Blob([html], { type: 'text/html' });
		onDownload(blob, `${data.title}.html`)
	}

	const onSaveText = () => {
		if (!editor) return
		const text = editor.getText()
		const blob = new Blob([text], { type: 'text/plain' });
		onDownload(blob, `${data.title}.txt`)
	}

  return (
	<nav className="flex items-center justify-between">
		<div className="flex gap-2 items-center">
			<Link href="/">
			<Image src="/logos/logo.svg" alt="Logo" width={36} height={36} />
			</Link>
			<div className="flex flex-col">
				<DocumentInput
					id={data._id}
					title={data.title}
				/>
				<div className="flex">
					<Menubar className="border-none bg-transparent shadow-none h-auto p-0">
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
								<RenameDialog documentId={data._id} initialTitle={data.title} >
									<MenubarItem
										onClick={(e) => e.stopPropagation()}
										onSelect={(e) => e.preventDefault()}
										>
										<FilePenIcon className="mr-2 h-4 w-4" />
										Rename
									</MenubarItem>
								</RenameDialog>
								<RemoveDialog documentId={data._id} >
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
										<MenubarItem onClick={onSaveJSON}>
											<FileJsonIcon className="size-4 mr-2" />
											JSON
										</MenubarItem>
										<MenubarItem onClick={onSaveHTML}>
											<BsFiletypeHtml className="size-4 mr-2" />
											HTML
										</MenubarItem>
										<MenubarItem onClick={() => window.print()}>
											<BsFilePdf className="size-4 mr-2" />
											PDF
										</MenubarItem>
										<MenubarItem onClick={onSaveText}>
											<FileTextIcon className="size-4 mr-2" />
											Text
										</MenubarItem>
									</MenubarSubContent>
								</MenubarSub>
								<MenubarSeparator />
								<MenubarItem onClick={() => window.print() }>
									<PrinterIcon className="size-4 mr-2" />
										Print <MenubarShortcut>⌘P</MenubarShortcut>
								</MenubarItem>
							</MenubarContent>
						</MenubarMenu>
						<MenubarMenu>
							<MenubarTrigger  className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
								Edit
							</MenubarTrigger>
							<MenubarContent className="print:hidden">
								<MenubarItem onClick={() => editor?.chain().undo().run()}>
									<Undo2Icon className="size-4 mr-2" />
									Undo <MenubarShortcut>⌘Z</MenubarShortcut>
								</MenubarItem>
								<MenubarItem onClick={() => editor?.chain().redo().run()}>
									<Redo2Icon className="size-4 mr-2" />
									Redo <MenubarShortcut>⌘Y</MenubarShortcut>
								</MenubarItem>
							</MenubarContent>
						</MenubarMenu>
						<MenubarMenu>
							<MenubarTrigger  className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
								Insert
							</MenubarTrigger>
							<MenubarContent>
								<MenubarSub>
									<MenubarSubTrigger>
										<Table className="size-4 mr-2" />
										Table
									</MenubarSubTrigger>
									<MenubarSubContent>
										<MenubarItem onClick={() => insertTable({rows: 1, cols: 1})}>
											1 x 1
										</MenubarItem>
										<MenubarItem onClick={() => insertTable({rows: 1, cols: 2})}>
											1 x 2
										</MenubarItem>
										<MenubarItem onClick={() => insertTable({rows: 2, cols: 1})}>
											2 x 1
										</MenubarItem>
										<MenubarItem onClick={() => insertTable({rows: 2, cols: 2})}>
											2 x 2
										</MenubarItem>
									</MenubarSubContent>
								</MenubarSub>
							</MenubarContent>

						</MenubarMenu>
						<MenubarMenu>
							<MenubarTrigger  className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
								Format
							</MenubarTrigger>

							<MenubarContent>
								<MenubarSub>
									<MenubarSubTrigger>
										<TextIcon className="size-4 mr-2" />
										Text
									</MenubarSubTrigger>
									<MenubarSubContent>
										<MenubarItem onClick={() => editor?.chain().focus().toggleBold().run()}>
											<BoldIcon className="size-4 mr-2" />
											Bold <MenubarShortcut>⌘B</MenubarShortcut>
										</MenubarItem>
										<MenubarItem onClick={() => editor?.chain().focus().toggleItalic().run()}>
											<ItalicIcon className="size-4 mr-2" />
											Italic <MenubarShortcut>⌘I</MenubarShortcut>
										</MenubarItem>
										<MenubarItem onClick={() => editor?.chain().focus().toggleUnderline().run()}>
											<UnderlineIcon className="size-4 mr-2" />
											Underline <MenubarShortcut>⌘U</MenubarShortcut>
										</MenubarItem>
										<MenubarItem onClick={() => editor?.chain().focus().toggleStrike().run()}>
											<StrikethroughIcon className="size-4 mr-2" />
											<span>Strikethrough&nbsp; &nbsp;</span><MenubarShortcut>⌘S</MenubarShortcut>
										</MenubarItem>
									</MenubarSubContent>
								</MenubarSub>
								<MenubarItem onClick={() => editor?.chain().focus().unsetAllMarks().run()}>
									<RemoveFormattingIcon className="size-4 mr-2" />
									Clear Formatting
								</MenubarItem>
							</MenubarContent>

						</MenubarMenu>
					</Menubar>
				</div>
			</div>
		</div>
		<div className="flex items-center gap-3 pl-6">
				<Avatars />
				<Inbox />
				<OrganizationSwitcher
					afterCreateOrganizationUrl="/"
					afterLeaveOrganizationUrl="/"
					afterSelectOrganizationUrl="/"
					afterSelectPersonalUrl="/" 
				/>
				<UserButton />
			</div>
	</nav>
  )
}
