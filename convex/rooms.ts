import { mutationGeneric, queryGeneric } from "convex/server";
import { v } from "convex/values";

export const list = queryGeneric({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("rooms").order("desc").collect();
  },
});

export const create = mutationGeneric({
  args: { name: v.string(), userId: v.id("users") },
  handler: async (ctx, { name, userId }) => {
    return await ctx.db.insert("rooms", {
      name,
      createdBy: userId,
      createdAt: Date.now(),
    });
  },
});
