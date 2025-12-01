"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { ConvexHttpClient } from "convex/browser";

import { Id } from "../../../../convex/_generated/dataModel";
import { api } from "../../../../convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function getDocuments(ids: Id<"documents">[]) {
	const documents = await convex.query(api.documents.getByIds, { ids });
	return documents;
}

export async function getUsers() {
	const { sessionClaims } = await auth();
	if (!sessionClaims) {
		throw new Error("Unauthorized");
	}
	const organizationId = (sessionClaims.o as { id?: string })?.id;
	// If no org, return empty list (solo users have no collaborators to fetch)
		if (!organizationId) {
				return [];
		}

	const clerk = await clerkClient();

	const response = await clerk.users.getUserList({
		organizationId: [organizationId],
	});

	const users = response.data.map((user) => {
		const name = user.fullName ?? user.primaryEmailAddress?.emailAddress ?? "Unknown User";
		const nameToNumber = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
		const hue = Math.abs(nameToNumber) % 360;
		const color = `hsl(${hue}, 80%, 60%)`;

		return {
			id: user.id,
			name,
			avatar: user.imageUrl || "",
			color,
		};
	});
	
	return users;
}