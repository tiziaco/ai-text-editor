"use client"

import Image from "next/image"
import Link from "next/link"
import DocumentInput from "./document-input"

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
	Menu,
	PrinterIcon,
	Redo2Icon,
	Save,
	Share2,
	StrikethroughIcon,
	Table,
	TextIcon,
	TrashIcon,
	UnderlineIcon,
	Undo2Icon,
} from "lucide-react"
import { BsFilePdf, BsFiletypeHtml } from "react-icons/bs"

export default function Navbar() {
  return (
	<nav className="flex items-center justify-between">
		<div className="flex gap-2 items-center">
			<Link href="/">
			<Image src="/logos/logo.svg" alt="Logo" width={36} height={36} />
			</Link>
			<div className="flex flex-col">
				<DocumentInput
				/>
				<div className="flex">
					<Menubar className="border-none bg-transparent shadow-none h-auto p-0">
						<MenubarMenu>
							<MenubarTrigger className="text-sm font-normal py-0.5 px-[7px] rounded-sm hover:bg-muted h-auto">
								File
							</MenubarTrigger>
							<MenubarContent className="print:hidden">
								<MenubarItem>
									<FilePlus className="mr-2 h-4 w-4" />
									New
								</MenubarItem>
								<MenubarItem>
									<FolderOpen className="mr-2 h-4 w-4" />
									Open
								</MenubarItem>
								<MenubarItem>
									<FilePenIcon className="mr-2 h-4 w-4" />
									Rename
								</MenubarItem>
								<MenubarItem>
									<TrashIcon className="mr-2 h-4 w-4" />
									Remove
								</MenubarItem>
								<MenubarSeparator />
								<MenubarSub>
									<MenubarSubTrigger>
										<FileIcon className="size-4 mr-2" />
										Save
									</MenubarSubTrigger>
									<MenubarSubContent>
										<MenubarItem>
											<FileJsonIcon className="size-4 mr-2" />
											JSON
										</MenubarItem>
										<MenubarItem>
											<BsFiletypeHtml className="size-4 mr-2" />
											HTML
										</MenubarItem>
										<MenubarItem>
											<BsFilePdf className="size-4 mr-2" />
											PDF
										</MenubarItem>
										<MenubarItem>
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
								<MenubarItem>
									<Undo2Icon className="size-4 mr-2" />
									Undo <MenubarShortcut>⌘Z</MenubarShortcut>
								</MenubarItem>
								<MenubarItem>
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
										<MenubarItem>
											1 x 1
										</MenubarItem>
										<MenubarItem>
											1 x 2
										</MenubarItem>
										<MenubarItem>
											2 x 1
										</MenubarItem>
										<MenubarItem>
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
										<MenubarItem>
											<BoldIcon className="size-4 mr-2" />
											Bold <MenubarShortcut>⌘B</MenubarShortcut>
										</MenubarItem>
										<MenubarItem>
											<ItalicIcon className="size-4 mr-2" />
											Italic <MenubarShortcut>⌘I</MenubarShortcut>
										</MenubarItem>
										<MenubarItem>
											<UnderlineIcon className="size-4 mr-2" />
											Underline <MenubarShortcut>⌘U</MenubarShortcut>
										</MenubarItem>
										<MenubarItem>
											<StrikethroughIcon className="size-4 mr-2" />
											<span>Strikethrough&nbsp; &nbsp;</span><MenubarShortcut>⌘S</MenubarShortcut>
										</MenubarItem>
									</MenubarSubContent>
								</MenubarSub>
							</MenubarContent>

						</MenubarMenu>
					</Menubar>
				</div>
			</div>
		</div>
	</nav>
  )
}
