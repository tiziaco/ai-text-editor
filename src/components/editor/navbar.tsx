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
	FilePlus,
	FolderOpen,
	Save,
	Share2,
} from "lucide-react"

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
							<MenubarTrigger>File</MenubarTrigger>
							<MenubarContent>
								<MenubarItem>
									<FilePlus className="mr-2 h-4 w-4" />
									New
								</MenubarItem>
								<MenubarItem>
									<FolderOpen className="mr-2 h-4 w-4" />
									Open
								</MenubarItem>
								<MenubarItem>
									<Save className="mr-2 h-4 w-4" />
									Save
								</MenubarItem>
								<MenubarSeparator />
								<MenubarItem>
									<Share2 className="mr-2 h-4 w-4" />
									Export
								</MenubarItem>
							</MenubarContent>
						</MenubarMenu>
					</Menubar>
				</div>
			</div>
		</div>
	</nav>
  )
}
