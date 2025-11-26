import { query, mutation } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { paginationOptsValidator } from "convex/server";


export const getByIds = query({
	args: { ids: v.array(v.id("documents")) },
	handler: async (ctx, { ids }) => {
		const documents: { id: string; name: string }[] = [];

		for (const id of ids) {
			const document = await ctx.db.get(id);

			if (document) {
				documents.push({ id: document._id, name: document.title });
			} else {
				documents.push({ id, name: "[Removed]" });
			}
		}
		
		return documents;
	},
});

export const get = query({ 
  args: { paginationOpts: paginationOptsValidator, search: v. optional(v.string()) },
  handler: async (ctx, {search, paginationOpts}) => {
		const user = await ctx.auth.getUserIdentity();
		
		if (!user) {
			throw new ConvexError("Unauthorized");
		}
 
		const organizationId = (user.organization_id ?? undefined) as
			string | undefined; 
		
		if (search && organizationId) {
			return await ctx.db.query("documents")
				.withSearchIndex("byTitle", (q) =>
					q.search("title", search).eq("organizationId", organizationId)
				)
				.paginate(paginationOpts);
		}

		if (search) {
			return await ctx.db.query("documents")
				.withSearchIndex("byTitle", (q) =>
					q.search("title", search).eq("ownerId", user.subject)
				)
				.paginate(paginationOpts);
		}

		if (organizationId) {
			return await ctx.db.query("documents")
				.withIndex("byOrganizationId", (q) =>
					q.eq("organizationId", organizationId))
				.paginate(paginationOpts);
		}

    return await ctx.db.query("documents")
		.withIndex("byOwnerId", (q) =>
			q.eq("ownerId", user.subject))
		.paginate(paginationOpts);
	},
});

export const create = mutation({
	args: {
		title: v.optional(v.string()),
		initialContent: v.optional(v.string()),
	},

	handler: async (ctx, args) => {
		const user = await ctx.auth.getUserIdentity();

		if (!user) {
			throw new ConvexError("Unauthorized");
		}

		const organizationId = (user.organization_id ?? undefined) as
			string | undefined; 

		const documentId = await ctx.db.insert("documents", {
			title: args.title ?? "Untitled Document",
			ownerId: user.subject,
			organizationId: organizationId, 
			initialContent: args.initialContent,
		});

		return documentId;
	},
});

export const removeById = mutation ({
	args: { id: v.id("documents") },
	handler: async (ctx, args) => {
		const user = await ctx.auth.getUserIdentity();

		if (!user) {
			throw new ConvexError("Unauthorized");
		}

		// TODO: Allow organization admins to delete documents owned by organization members
		// Use same pattern as in renameById, if needed

		const document = await ctx.db.get(args.id);
		if (!document) {
			throw new ConvexError("Document not found");
		}
		if (document.ownerId !== user.subject) {
			throw new ConvexError("Forbidden");
		}
		await ctx.db.delete(args.id);
	},
});

export const renameById = mutation ({
	args: { id: v.id("documents"), newTitle: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.auth.getUserIdentity();
		
		if (!user) {
			throw new ConvexError("Unauthorized");
		}

		const organizationId = (user.organization_id ?? undefined) as string | undefined;

		const document = await ctx.db.get(args.id);
		if (!document) {
			throw new ConvexError("Document not found");
		}

		const isOwner = document.ownerId === user.subject;
		const isOrganizationMember = !!(document.organizationId && document.organizationId === organizationId);

		if (!isOwner && !isOrganizationMember) {
			throw new ConvexError("Forbidden");
		}
		await ctx.db.patch(args.id, { title: args.newTitle });
	},
});

export const getById = query({
	args: { id: v.id("documents") },
	handler: async (ctx, args) => {

		const document = await ctx.db.get(args.id);
		if (!document) {
			throw new ConvexError("Document not found");
		}
		return document;
	}
});