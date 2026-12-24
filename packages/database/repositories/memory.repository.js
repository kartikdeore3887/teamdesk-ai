import { connectDB } from "../mongodb.js";
import { generateQueryEmbedding } from "../../ai-core/src/rag/embeddings.service.js";
import { calculateCosineSimilarity } from "../../ai-core/src/memory/memory-similarity.service.js";

const VALID_SCOPES = ["user", "organization"];

const DEFAULT_RETRIEVAL_LIMIT = 5;
const MAX_CANDIDATES = 50;

// --------------------------------------------------
// Validation
// --------------------------------------------------

const validateMemoryInput = ({
  tenantId,
  userId,
  memoryType,
  content,
  scope,
}) => {
  if (!tenantId || !userId) {
    throw new Error("Tenant ID and User ID are required.");
  }

  if (!VALID_SCOPES.includes(scope)) {
    throw new Error("Invalid memory scope.");
  }

  if (!memoryType || typeof memoryType !== "string") {
    throw new Error("Valid memory type is required.");
  }

  if (typeof content !== "string" || !content.trim()) {
    throw new Error("Memory content is required.");
  }
};

// --------------------------------------------------
// Save Memory
// --------------------------------------------------

export async function saveMemory({
  tenantId,
  userId,
  memoryType,
  content,
  metadata = {},
  scope = "user",
}) {
  validateMemoryInput({
    tenantId,
    userId,
    memoryType,
    content,
    scope,
  });

  const db = await connectDB();

  const normalizedContent = content.trim();
  const now = new Date();

  const ownerId = scope === "user" ? userId : tenantId;

  const contentEmbedding = await generateQueryEmbedding(normalizedContent);

  const memory = {
    tenantId,
    userId: scope === "user" ? userId : null,
    createdBy: userId,
    scope,
    ownerId,
    memoryType,
    content: normalizedContent,
    metadata,
    contentEmbedding,
    status: "active",
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection("agent_memories").updateOne(
    {
      tenantId,
      scope,
      ownerId,
      memoryType,
      content: normalizedContent,
    },
    {
      $set: {
        metadata,
        contentEmbedding,
        status: "active",
        updatedAt: now,
      },
      $setOnInsert: {
        userId: scope === "user" ? userId : null,
        createdBy: userId,
        createdAt: now,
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

// --------------------------------------------------
// Get User Memories
// Backward compatibility for existing HR agent
// --------------------------------------------------

export async function getUserMemories({ tenantId, userId, limit = 10 }) {
  if (!tenantId || !userId) {
    throw new Error("Tenant ID and User ID are required.");
  }

  const db = await connectDB();

  return db
    .collection("agent_memories")
    .find({
      tenantId,
      userId,
      status: { $ne: "archived" },
      $or: [{ scope: "user" }, { scope: { $exists: false } }],
    })
    .sort({ updatedAt: -1 })
    .limit(Math.min(Math.max(limit, 1), 50))
    .toArray();
}

// --------------------------------------------------
// Retrieve Relevant Memories
// --------------------------------------------------

export async function getRelevantMemories({
  tenantId,
  userId,
  query,
  limit = DEFAULT_RETRIEVAL_LIMIT,
  includeOrganization = false,
  minScore = 0.35,
}) {
  if (!tenantId || !userId || !query?.trim()) {
    throw new Error("Tenant ID, User ID and query are required.");
  }

  const db = await connectDB();

  const queryEmbedding = await generateQueryEmbedding(query.trim());

  const scopeConditions = [
    {
      scope: "user",
      ownerId: userId,
    },
    {
      scope: { $exists: false },
      userId,
    },
  ];

  if (includeOrganization) {
    scopeConditions.push({
      scope: "organization",
      ownerId: tenantId,
    });
  }

  const candidates = await db
    .collection("agent_memories")
    .find({
      tenantId,
      status: { $ne: "archived" },
      $or: scopeConditions,
    })
    .sort({ updatedAt: -1 })
    .limit(MAX_CANDIDATES)
    .toArray();

  
  const relevantMemories = candidates
    .map((memory) => {
      try {
        const score = calculateCosineSimilarity(
          queryEmbedding,
          memory.contentEmbedding,
        );

        return {
          ...memory,
          relevanceScore: score,
        };
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .filter((memory) => memory.relevanceScore >= minScore)
    .sort((a, b) => b.relevanceScore - a.relevanceScore);

  const safeLimit = Math.min(
    Math.max(Number(limit) || 1, 1),
    DEFAULT_RETRIEVAL_LIMIT,
  );

  return relevantMemories.slice(0, safeLimit);


}
