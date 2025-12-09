"use client"

import Image from "next/image"
import Link from "next/link"
import { DocumentInput } from "../../ui/navbar"
import { Avatars } from "../../ui/navbar"
import { Inbox } from "../../ui/navbar"
import { MenubarWrapper } from "../../ui/menubar"
import { OrganizationSwitcher, UserButton } from "@clerk/nextjs"

import { Doc } from "../../../../../convex/_generated/dataModel";


interface DocsLayoutNavbarProps {
	data: Doc<"documents">;
}

export function DocsLayoutNavbar({ data }: DocsLayoutNavbarProps) {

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
					<MenubarWrapper documentData={data} />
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
	);
}
