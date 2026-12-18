import { connectDB } from "../mongodb.js";
import { generateQueryEmbedding } from "../../ai-core/src/rag/embeddings.service.js";

// Save long-term memory

export async function saveMemory({
  tenantId,
  userId,
  memoryType,
  content,
  metadata = {},
}) {
  if (!tenantId || !userId) {
    throw new Error("Tenant ID and User ID are required.");
  }

  if (!memoryType || !content?.trim()) {
    throw new Error("Memory type and content are required.");
  }

  const db = await connectDB();

  const now = new Date();

  const normalizedContent = content.trim();
  const contentEmbedding = await generateQueryEmbedding(normalizedContent);

  const memory = {
    tenantId,
    userId,
    memoryType,
    content: normalizedContent,
    metadata,
    contentEmbedding,
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection("agent_memories").updateOne(
    {
      tenantId: memory.tenantId,
      userId: memory.userId,
      memoryType: memory.memoryType,
      content: memory.content,
    },
    {
      $set: {
        metadata: memory.metadata,
        contentEmbedding: memory.contentEmbedding,
        updatedAt: memory.updatedAt,
      },
      $setOnInsert: {
        createdAt: memory.createdAt,
      },
    },
    { upsert: true },
  );

  return {
    success: true,
    inserted: result.upsertedCount > 0,
    updated: result.modifiedCount > 0,
  };
}

// Retrieve user's long-term memories
export async function getUserMemories({ tenantId, userId }) {
  if (!tenantId || !userId) {
    throw new Error("Tenant ID and User ID are required.");
  }

  const db = await connectDB();

  return await db
    .collection("agent_memories")
    .find({ tenantId, userId })
    .sort({ updatedAt: -1 })
    .toArray();
}
