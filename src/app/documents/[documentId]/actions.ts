"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";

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

	const users = response.data.map((user) => ({
		id: user.id,
		name: user.fullName ?? user.primaryEmailAddress?.emailAddress ?? "Unknown User",
		avatar: user.imageUrl || "",
	}));
	
	return users;
}