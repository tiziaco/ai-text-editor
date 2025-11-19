import { query, mutation } from "./_generated/server";
import { ConvexError, v } from "convex/values";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("documents").collect();  },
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
		if (typeof user.userId !== "string") {
			throw new ConvexError("Invalid user id");
		}
		const documentId = await ctx.db.insert("documents", {
			title: args.title ?? "Untitled Document",
			ownerId: user.userId,
			initialContent: args.initialContent,
		});
		return documentId;
	},
});
