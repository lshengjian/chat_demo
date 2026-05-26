import { mutationGeneric, queryGeneric } from "convex/server";
import { v } from "convex/values";

export const list = queryGeneric({
  args: { roomId: v.id("rooms") },
  handler: async (ctx, { roomId }) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_room", (q: any) => q.eq("roomId", roomId))
      .order("asc")
      .collect();
  },
});

export const generateUploadUrl = mutationGeneric({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const getImageUrl = queryGeneric({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, { storageId }) => {
    return await ctx.storage.getUrl(storageId);
  },
});

export const send = mutationGeneric({
  args: {
    roomId: v.id("rooms"),
    userId: v.id("users"),
    username: v.string(),
    content: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
  },
  handler: async (ctx, args) => {
    const { imageStorageId, ...rest } = args;
    return await ctx.db.insert("messages", {
      ...rest,
      ...(imageStorageId !== undefined ? { imageStorageId } : {}),
      createdAt: Date.now(),
    });
  },
});
