"use client";

import { ReactNode } from "react";
import {
	LiveblocksProvider,
	RoomProvider,
	ClientSideSuspense,
} from "@liveblocks/react/suspense";
import { useParams } from "next/navigation";
import FullscreenLoader from "../loaders/fullscreen-loader";

export function Room({ children }: { children: ReactNode }) {
	const params = useParams();
	const documentId = params.documentId as string;

	return (
		<LiveblocksProvider
			throttle={16}
			authEndpoint="/api/liveblocks-auth"
		>
			<RoomProvider id={documentId}>
				<ClientSideSuspense fallback={<FullscreenLoader label="Loading document..."/>}>
					{children}
				</ClientSideSuspense>
			</RoomProvider>
		</LiveblocksProvider>
	);
}