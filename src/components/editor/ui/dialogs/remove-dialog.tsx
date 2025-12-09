"use client";

import { useMutation } from "convex/react";
import { useState } from "react";

import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { api } from "../../../../../convex/_generated/api";
import { Id } from "../../../../../convex/_generated/dataModel";


interface RemoveDialogProps {
    documentId: Id<"documents">;
    children: React.ReactNode;
}

export function RemoveDialog({ documentId, children }: RemoveDialogProps) {
    const remove = useMutation(api.documents.removeById);
    const [isRemoving, setIsRemoving] = useState(false);

    const handleDelete = (id: Id<"documents">) => async (e?: React.MouseEvent<HTMLButtonElement>) => {
        if (e) e.stopPropagation();
        setIsRemoving(true);
        try {
            await remove({ id });
            toast.success("Document deleted successfully");
        } catch (error) {
            console.error("Failed to delete document:", error);
            toast.error("Failed to delete document");
        } finally {
            setIsRemoving(false);
        }
    }
    
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                {children}
            </AlertDialogTrigger>
            <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure you want to delete this document?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={(e) => e.stopPropagation()}>
                        Cancel
                    </AlertDialogCancel>
                    <AlertDialogAction
                    disabled={isRemoving}
                    onClick={handleDelete(documentId)}
                    >
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
