"use client";

import { useMutation } from "convex/react";
import { useState } from "react";

import { Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

import { api } from "../../../../../convex/_generated/api";
import { Id } from "../../../../../convex/_generated/dataModel";


interface RenameDialogProps {
    documentId: Id<"documents">;
    initialTitle: string;
    children: React.ReactNode;
}

export function RenameDialog({ documentId, initialTitle,  children }: RenameDialogProps) {
    const rename = useMutation(api.documents.renameById);
    const [isUpdating, setIsUpdating] = useState(false);

    const [title, setTitle] = useState(initialTitle);
    const [open, setOpen] = useState(false)

    const handleRename = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsUpdating(true);
        try {
            await rename({ id: documentId, newTitle: title.trim() || "Untitled" });
            toast.success("Document renamed successfully");
        } catch (error) {
            console.error("Failed to rename document:", error);
            toast.error("Failed to rename document");
        } finally {
            setIsUpdating(false);
            setOpen(false);
        }
    }
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent onClick={(e) => e.stopPropagation()}>
                <form onSubmit={handleRename}>
                <DialogHeader>
                    <DialogTitle>Rename document</DialogTitle>
                    <DialogDescription>
                        Enter the new name for the document.
                    </DialogDescription>
                </DialogHeader>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        type="text"
                        placeholder="Document Title" 
                        className="w-full my-4"
                    />
                <DialogFooter>
                    <Button
                        onClick={(e) => {
                            e.stopPropagation();
                            setOpen(false);
                        }}
                        variant="ghost"
                    >
                        Cancel
                    </Button> 
                    <Button
                        type="submit"
                        disabled={isUpdating}
                        onClick={(e) => e.stopPropagation()}
                    >
                        Save
                    </Button>
                </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
