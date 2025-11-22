import { ExternalLinkIcon, MoreVertical, TrashIcon } from "lucide-react";
import { Id } from "../../../convex/_generated/dataModel";
import { Button } from "../ui/button";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import RemoveDialog from "./remove-dialog";


interface DocumentMenuProps {
	documentId: Id<"documents">;
	title: string;
	onNewTab: (id: Id<"documents">) => void;
}

export default function DocumentMenu({ documentId, title, onNewTab }: DocumentMenuProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="icon" className="rounded-full">
					<MoreVertical className="size-4" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<RemoveDialog documentId={documentId}>
					<DropdownMenuItem 
						onSelect={(e) => e.preventDefault()}
						onClick={(e) => e.stopPropagation()}
					>
						<TrashIcon className="size-4 mr-2" />
						Delete
					</DropdownMenuItem>
				</RemoveDialog>
				<DropdownMenuItem onClick={() => onNewTab(documentId)}>
					<ExternalLinkIcon className="size-4 mr-2" />
					Open in new tab
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
