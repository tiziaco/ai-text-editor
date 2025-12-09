import { auth } from "@clerk/nextjs/server";
import { preloadQuery } from "convex/nextjs";

import { DocsLayoutDocument } from "@/components/editor";

import { Id } from "../../../../convex/_generated/dataModel";
import { api } from "../../../../convex/_generated/api";

interface DocumentIdPageProps {
	params: Promise<{
		documentId: Id<"documents">;
	}>;
	// optional:
	// searchParams?: { [key: string]: string | string[] | undefined };
}

export default async function DocumentIdPage({ params }: DocumentIdPageProps) {
	const { documentId } = await params;

	const { getToken } = await auth();
	const token = await getToken({ template: "convex" }) ?? undefined;

	if (!token) {
		throw new Error("User is not authenticated");
	}

	const preloadedDocument = await preloadQuery(
		api.documents.getById,
		{ id: documentId },
		{ token }
	);

	return (
		<DocsLayoutDocument preloadedDocument={preloadedDocument} />
	);
}
