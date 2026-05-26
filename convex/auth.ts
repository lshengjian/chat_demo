import { mutationGeneric } from "convex/server";
import { v } from "convex/values";

export const register = mutationGeneric({
  args: { username: v.string(), password: v.string() },
  handler: async (ctx, { username, password }) => {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_username", (q: any) => q.eq("username", username))
      .first();
    if (existing) return null;
    return await ctx.db.insert("users", { username, password });
  },
});

export const login = mutationGeneric({
  args: { username: v.string(), password: v.string() },
  handler: async (ctx, { username, password }) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_username", (q: any) => q.eq("username", username))
      .first();
    if (!user || user.password !== password) return null;
    return user._id;
  },
});
