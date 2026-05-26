import { mutationGeneric, queryGeneric } from "convex/server";
import { v } from "convex/values";

export const toggle = mutationGeneric({
  args: { messageId: v.id("messages"), userId: v.id("users") },
  handler: async (ctx, { messageId, userId }) => {
    const existing = await ctx.db
      .query("likes")
      .withIndex("by_message_user", (q: any) =>
        q.eq("messageId", messageId).eq("userId", userId)
      )
      .first();

    if (existing) {
      await ctx.db.delete(existing._id);
      return false;
    } else {
      await ctx.db.insert("likes", { messageId, userId });
      return true;
    }
  },
});

export const getState = queryGeneric({
  args: { messageId: v.id("messages"), userId: v.id("users") },
  handler: async (ctx, { messageId, userId }) => {
    const likes = await ctx.db
      .query("likes")
      .withIndex("by_message", (q: any) => q.eq("messageId", messageId))
      .collect();
    const liked = likes.some((l) => l.userId === userId);
    return { liked, count: likes.length };
  },
});
