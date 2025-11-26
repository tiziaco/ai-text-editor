import {Liveblocks } from "@liveblocks/node";
import { ConvexHttpClient } from "convex/browser";
import { auth, currentUser } from "@clerk/nextjs/server";
import { api } from "../../../../convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
const liveblocks = new Liveblocks({
		secret: process.env.LIVEBLOCKS_SECRET_KEY!,
});

export async function POST(request: Request) {
	const { sessionClaims } = await auth();
	if (!sessionClaims) {
		return new Response("Unauthorized", { status: 401 });
	}
	const organizationId = (sessionClaims.o as { id?: string })?.id;


	const user = await currentUser();
	if (!user) {
		return new Response("Unauthorized", { status: 401 });
	}

	const { room } = await request.json();
	const document = await convex.query(api.documents.getById, { id: room });
	if (!document) {
		return new Response("Document not found", { status: 404 });
	}

	const isOwner = document.ownerId === user.id;
	const isOrganizationMember = !!(document.organizationId && document.organizationId === organizationId);

	if (!isOwner && !isOrganizationMember) {
		return new Response("Forbidden", { status: 403 });
	}

	const session = liveblocks.prepareSession(user.id, {
		userInfo: {
			name: user.firstName ?? user.primaryEmailAddress?.emailAddress ?? "Unknown User",
			avatar: user.imageUrl,
		},
	});
	session.allow(room, session.FULL_ACCESS);
	const { body, status } = await session.authorize();
	return new Response(body, { status });
}