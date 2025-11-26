"use client";

import { useParams } from "next/navigation";
import { ReactNode, useEffect, useMemo, useState } from "react";
import {
	LiveblocksProvider,
	RoomProvider,
	ClientSideSuspense,
} from "@liveblocks/react/suspense";
import FullscreenLoader from "../loaders/fullscreen-loader";
import { getUsers } from "@/app/documents/[documentId]/actions";
import { toast } from "sonner";

type User = {
	id: string;
	name: string;
	avatar: string;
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
			authEndpoint="/api/liveblocks-auth"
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
			resolveRoomsInfo={() => [1]}
		>
			<RoomProvider id={documentId}>
				<ClientSideSuspense fallback={<FullscreenLoader label="Loading document..."/>}>
					{children}
				</ClientSideSuspense>
			</RoomProvider>
		</LiveblocksProvider>
	);
}