import { connectDB } from "../mongodb.js";
import { generateQueryEmbedding } from "../../ai-core/src/rag/embeddings.service.js";
import { calculateCosineSimilarity } from "../../ai-core/src/memory/memory-similarity.service.js";
import { ObjectId } from "mongodb";

const VALID_SCOPES = ["user", "organization"];

const DEFAULT_RETRIEVAL_LIMIT = 5;
const MAX_CANDIDATES = 50;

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
// Safe Limit
// --------------------------------------------------

const getSafeLimit = (limit, maxLimit) => {
  const parsedLimit = Number(limit);

  if (!Number.isFinite(parsedLimit)) {
    return 1;
  }

  return Math.min(Math.max(Math.floor(parsedLimit), 1), maxLimit);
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

  const safeLimit = getSafeLimit(limit, MAX_CANDIDATES);

  return db
    .collection("agent_memories")
    .find({
  tenantId,
  status: { $ne: "archived" },
  $or: [
    {
      scope: "user",
      ownerId: userId,
    },
    {
      scope: "user",
      userId,
      ownerId: { $exists: false },
    },
    {
      scope: { $exists: false },
      userId,
    },
  ],
})
    .sort({ updatedAt: -1 })
    .limit(safeLimit)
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
  if (!tenantId || !userId || typeof query !== "string" || !query.trim()) {
    throw new Error("Tenant ID, User ID and valid query are required.");
  }

  if (!Number.isFinite(minScore) || minScore < 0 || minScore > 1) {
    throw new Error("minScore must be between 0 and 1.");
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

  const safeLimit = getSafeLimit(limit, DEFAULT_RETRIEVAL_LIMIT);

  return relevantMemories.slice(0, safeLimit);
}

// --------------------------------------------------
// Find Similar Memories
// Semantic Duplicate Detection
// --------------------------------------------------

export async function findSimilarMemories({
  tenantId,
  userId,
  memoryType,
  content,
  scope = "user",
  limit = DEFAULT_RETRIEVAL_LIMIT,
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

  // Generate embedding for incoming memory
  const queryEmbedding = await generateQueryEmbedding(normalizedContent);

  // Determine memory owner
  const ownerId = scope === "user" ? userId : tenantId;

  // Search only within the same tenant, scope,
  // owner and memory type
  const candidates = await db
    .collection("agent_memories")
    .find({
      tenantId,
      scope,
      ownerId,
      memoryType,
      status: { $ne: "archived" },
    })
    .sort({ updatedAt: -1 })
    .limit(MAX_CANDIDATES)
    .toArray();

  // Calculate semantic similarity
  const similarMemories = candidates
    .map((memory) => {
      try {
        const score = calculateCosineSimilarity(
          queryEmbedding,
          memory.contentEmbedding,
        );

        return {
          ...memory,
          similarityScore: score,
        };
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .sort((a, b) => b.similarityScore - a.similarityScore);

  const safeLimit = getSafeLimit(limit, 10);

  return similarMemories.slice(0, safeLimit);
}

export async function archiveMemory({ tenantId, userId, memoryId }) {
  if (!tenantId || !userId || !memoryId) {
    throw new Error("Tenant ID, User ID and Memory ID are required.");
  }

  const db = await connectDB();

  const now = new Date();

  if (!ObjectId.isValid(memoryId)) {
    throw new Error("Invalid Memory ID");
  }

  const objectId = new ObjectId(memoryId);

const filter = {
  _id: objectId,
  tenantId,
  scope: "user",
  ownerId: userId,
  status: "active",
};

  const result = await db.collection("agent_memories").updateOne(filter, {
    $set: {
      status: "archived",
      archivedAt: now,
      archivedBy: userId,
      updatedAt: now,
    },
  });

  return {
    success: result.matchedCount === 1,
    archived: result.modifiedCount === 1,
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount,
  };
}

export async function updateMemory({
  tenantId,
  userId,
  memoryId,
  memoryType,
  content,
  metadata = {},
}) {
 if (
  !tenantId ||
  !userId ||
  !memoryId ||
  typeof memoryType !== "string" ||
  !memoryType.trim() ||
  typeof content !== "string" ||
  !content.trim()
) {
  throw new Error(
    "Tenant ID, User ID, Memory ID, MemoryType and content are required.",
  );
}

  validateMemoryInput({
    tenantId,
    userId,
    memoryType,
    content,
    scope: "user",
  });

  if (!ObjectId.isValid(memoryId)) {
    throw new Error("Invalid Memory ID");
  }
  const db = await connectDB();

  const result = await db.collection("agent_memories").findOne({
    _id: new ObjectId(memoryId),
    tenantId,
    scope: "user",
    ownerId: userId,
    status: "active",
  });

  if (!result) {
    throw new Error("Memory not found or access denied.");
  }

  if (
    result.content.trim() === content.trim() &&
    result.memoryType === memoryType
  ) {
    return {
      success: true,
      inserted: false,
      updated: false,
      archived: false,
      unchanged: true,
    };
  }

  const memoryResult = await saveMemory({
    tenantId,
    userId,
    memoryType,
    content,
    metadata,
    scope: "user",
  });

  if (!memoryResult.success) {
    throw new Error("Failed to save updated memory");
  }

  const archiveResult = await archiveMemory({
    tenantId,
    userId,
    memoryId: result._id,
  });

  if (!archiveResult.success || !archiveResult.archived) {
    throw new Error("Failed to archive old memory.");
  }
  return {
    success: true,
    inserted: memoryResult.inserted,
    updated: memoryResult.updated,
  };
}
