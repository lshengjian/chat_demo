import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    username: v.string(),
    password: v.string(),
  }).index("by_username", ["username"]),

  rooms: defineTable({
    name: v.string(),
    createdBy: v.id("users"),
    createdAt: v.number(),
  }),

  messages: defineTable({
    roomId: v.id("rooms"),
    userId: v.id("users"),
    username: v.string(),
    content: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    createdAt: v.number(),
  }).index("by_room", ["roomId", "createdAt"]),

  likes: defineTable({
    messageId: v.id("messages"),
    userId: v.id("users"),
  }).index("by_message", ["messageId"])
    .index("by_message_user", ["messageId", "userId"]),
});
