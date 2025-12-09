"use client";

import Editor from "@/components/editor/core/editor"
import { DocsLayoutNavbar } from "./navbar";
import { Ruler } from "./ruler";
import { Room } from "@/components/editor/collaboration/room";
import { Toolbar } from "@/components/editor/ui/toolbar";

import { Preloaded, usePreloadedQuery } from "convex/react";
import { api } from "../../../../../convex/_generated/api";

interface DocumentProps { 
		preloadedDocument: Preloaded<typeof api.documents.getById>;
}

export function Document({ preloadedDocument }: DocumentProps) {
	const document = usePreloadedQuery(preloadedDocument);

	return (
		<Room>
			<div className="min-h-screen bg-[#fafbfd]">
				<div className="flex flex-col px-4 pt-2 gap-y-2 fixed top-0 left-0 right-0 z-10 bg-[#fafbfd] print:hidden">
					<DocsLayoutNavbar data={document} />
					<Toolbar />
				</div>
				<div className="pt-[114px] print:pt-0">
					<div className="size-full overflow-x-auto bg-[#F9FBFD] px-4 print:p-0 print:bg-white print:overflow-visible">
						<Ruler />
						<div className="min-w-max flex justify-center w-[816px] py-4 print:py-0 mx-auto print:w-full print:min-w-0">
							<Editor initialContent={document.initialContent}/>
						</div>
					</div>
				</div>
			</div>
		</Room>
	);
}
