import { useMutation } from "convex/react";
import { useRef, useState } from "react";
import { BsCloudCheck, BsCloudSlash } from "react-icons/bs"

import { useDebouncedCallback } from "use-debounce";
import { api } from "../../../../../convex/_generated/api";
import { toast } from "sonner";
import { Id } from "../../../../../convex/_generated/dataModel";
import { useStatus } from "@liveblocks/react";
import { LoaderIcon } from "lucide-react";

interface DocumentInputProps {
	id: Id<"documents">;
	title: string;
}

export function DocumentInput({ id, title }: DocumentInputProps) {
	const status = useStatus();

	const [value, setValue] = useState(title);
	const [isPending, setIsPending] = useState(false);
	const [isEditing, setIsEditing] = useState(false);

	const inputRef = useRef<HTMLInputElement>(null); 
	const mutate = useMutation(api.documents.renameById);

	const debouncedUpdate = useDebouncedCallback(async (newTitle: string) => {
		if (newTitle === title)	return; 

		setIsPending(true);
		try { 
			await mutate({ id, newTitle });
			setIsEditing(false); 
		} catch (error) {
			console.error("Failed to rename document:", error);
			toast.error("Failed to rename document");
		} finally {
			setIsPending(false); 
		}
	}, 1000);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		debouncedUpdate.flush();
		setIsEditing(false);
	} 

	const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = e.target.value;
		setValue(newValue);
		debouncedUpdate(newValue);
	}

	const showLoader = isPending || status === "connecting" || status === "reconnecting";
	const showError = status === "disconnected";

  return (
	<div className="flex items-center gap-2">
		{isEditing ? ( 
			<form onSubmit={handleSubmit} className="relative w-fit max-w-[50ch]" >
				<span className="invisible whitespace-pre px-1.5 text-lg">
					{value || " "}
				</span>
				<input
					ref={inputRef}
					value={value}
					onChange={onChange}
					onBlur={() => setIsEditing(false)}
					className="absolute inset-0 text-lg text-black px-1.5 bg-transparent truncate"
				/>
			</form>
		) : (
			<span
				onClick={() => {
					setIsEditing(true);
					setTimeout(() => {
						inputRef.current?.focus();
					}, 0);
				}}
				className="text-lg px-1.5 cursor-pointer truncate"
			>
				{title}
			</span>
		)} 
		{showError && <BsCloudSlash className="size-4" />}
		{!showError && !showLoader && <BsCloudCheck className="size-4" />}
		{showLoader && <LoaderIcon className="size-4 animate-spin text-muted-foreground" />}
	</div>
  )
}
