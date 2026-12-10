import { ObjectId } from "mongodb";
import { connectDB } from "../mongodb.js";

export async function getConversationById({
  tenantId,
  userId,
  conversationId,
}) {
  const db = await connectDB();

  if (!ObjectId.isValid(conversationId)) {
    return null;
  }

  return await db.collection("conversations").findOne({
    _id: new ObjectId(conversationId),
    tenantId,
    userId,
  });
}

// 1. Create a new conversation
export async function createConversation({ tenantId, userId, title }) {
  const db = await connectDB();

  const now = new Date();

  const conversation = {
    tenantId,
    userId,
    title: title || "New Conversation",
    status: "active",
    createdAt: now,
    updatedAt: now,
  };

  const result = await db
    .collection("conversations")
    .insertOne(conversation);

  return {
    conversationId: result.insertedId.toString(),
    ...conversation,
  };
}

// 2. Save user or AI message
export async function saveMessage({
  tenantId,
  userId,
  conversationId,
  role,
  content,
}) {
  const db = await connectDB();

  const message = {
    tenantId,
    userId,
    conversationId,
    role,
    content,
    createdAt: new Date(),
  };

  const result = await db
    .collection("messages")
    .insertOne(message);

  await db.collection("conversations").updateOne(
    {
      _id: new ObjectId(conversationId),
      tenantId,
      userId,
    },
    {
      $set: { updatedAt: new Date() },
    },
  );

  return {
    messageId: result.insertedId.toString(),
    ...message,
  };
}

// 3. Get conversation messages
export async function getConversationMessages({
  tenantId,
  userId,
  conversationId,
}) {
  const db = await connectDB();

  return await db
    .collection("messages")
    .find({
      tenantId,
      userId,
      conversationId,
    })
    .sort({ createdAt: 1 })
    .toArray();
}
