"use client";

import { useParams } from "next/navigation";
import { ReactNode, useEffect, useMemo, useState } from "react";
import {
	LiveblocksProvider,
	RoomProvider,
	ClientSideSuspense,
} from "@liveblocks/react/suspense";
import FullscreenLoader from "../../loaders/fullscreen-loader";
import { getUsers, getDocuments } from "@/app/documents/[documentId]/actions";
import { toast } from "sonner";
import { Id } from "../../../../convex/_generated/dataModel";

type User = {
	id: string;
	name: string;
	avatar: string;
	color: string;
};

export function Room({ children }: { children: ReactNode }) {
	const params = useParams();
	const documentId = params.documentId as string;

	const [users, setUsers] = useState<User[]>([]);

	const fetchUsers = useMemo(
		() => async () => {
			try {
				const list = await getUsers();
				setUsers(list);
			} catch (error) {
				console.error("Failed to fetch users:", error);
				toast.error("Failed to fetch users");
			}
		},
		[],
	);

	useEffect(() => {
		fetchUsers();
	}, [fetchUsers]);

	return (
		<LiveblocksProvider
			throttle={16}
			authEndpoint={async () => {
				const endpoint = "/api/liveblocks-auth";
				const room = params.documentId as string;

				const response = await fetch(endpoint, {
					method: "POST",
					body: JSON.stringify({ room }),
				});

				return await response.json();
			}}
			resolveUsers={({ userIds }) => {
				return userIds.map(
					(userId) => users.find((user) => user.id === userId) ?? undefined);
			}}
			resolveMentionSuggestions={({ text }) => {
				let filteredUsers = users;

				if (text) {
					filteredUsers = users.filter((user) =>
						user.name.toLowerCase().includes(text.toLowerCase()));
				}

				return filteredUsers.map((user) => user.id);
			}}
			resolveRoomsInfo={async ({roomIds}) => {
				const documents = await getDocuments(roomIds as Id<"documents">[]);
				return documents.map((doc) => ({
					id: doc.id,
					name: doc.name || "Untitled Document",
				}));
			}}
		>
			<RoomProvider
				id={documentId}
				initialStorage={{leftMargin: 56, rightMargin: 56}}
			>
				<ClientSideSuspense fallback={<FullscreenLoader label="Loading document..."/>}>
					{children}
				</ClientSideSuspense>
			</RoomProvider>
		</LiveblocksProvider>
	);
}