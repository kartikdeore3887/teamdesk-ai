import { qdrantClient } from "../client.js";
import { generateDeterministicId } from "../utils/deterministic-id.js";

const COLLECTION_NAME = "teamdesk_documents";

export const insertVector = async ({
  tenantId,
  documentId,
  content,
  vector,
  chunkIndex,
  pageNumber,
}) => {
  if (!Array.isArray(vector) || vector.length !== 768) {
    throw new Error("Invalid vector. Expected 768 dimensions.");
  }

  const uniqueId = generateDeterministicId({
    tenantId,
    documentId,
    chunkIndex,
  });

  const result = await qdrantClient.upsert(COLLECTION_NAME, {
    points: [
      {
        id: uniqueId,
        vector,
        payload: {
          tenantId,
          documentId,
          content,
          chunkIndex,
          pageNumber,
        },
      },
    ],
    wait: true,
  });

  return {
    id: uniqueId,
    result,
  };
};

export const deleteDocumentVectors = async (tenantId, documentId) => {
  const result = await qdrantClient.delete(COLLECTION_NAME, {
    filter: {
      must: [
        {
          key: "tenantId",
          match: {
            value: tenantId,
          },
        },
        {
          key: "documentId",
          match: {
            value: documentId,
          },
        },
      ],
    },
    wait: true,
  });

  return result;
};

export const deleteStaleChunks = async (
  tenantId,
  documentId,
  newChunkCount,
) => {
  const result = await qdrantClient.delete(COLLECTION_NAME, {
    filter: {
      must: [
        {
          key: "tenantId",
          match: {
            value: tenantId,
          },
        },
        {
          key: "documentId",
          match: {
            value: documentId,
          },
        },
        {
          key: "chunkIndex",
          range: {
            gte: newChunkCount,
          },
        },
      ],
    },
    wait: true,
  });

  return result;
};

export const searchSimilarVectors = async ({
  tenantId,
  queryVector,
  limit = 5,
  scoreThreshold = 0.7,
}) => {
  if (!tenantId) {
    throw new Error("Tenant ID not found");
  }

  if (!Array.isArray(queryVector) || queryVector.length !== 768) {
    throw new Error("Invalid vector. Expected 768 dimensions.");
  }

  if (
    queryVector.some(
      (value) => typeof value !== "number" || !Number.isFinite(value),
    )
  ) {
    throw new Error("Query vector not found");
  }

  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("Invalid limit");
  }

  if (
    !Number.isFinite(scoreThreshold) ||
    scoreThreshold < 0 ||
    scoreThreshold > 1
  ) {
    throw new Error("Invalid score threshold");
  }

  const result = await qdrantClient.query(COLLECTION_NAME, {
    query: queryVector,
    limit,
    score_threshold: scoreThreshold,
    filter: {
      must: [
        {
          key: "tenantId",
          match: {
            value: tenantId,
          },
        },
      ],
    },
    with_payload: true,
  });

  console.log("Qdrant Search Result:", result);
  console.log("Tenant ID:", tenantId);
  console.log("Query Vector Length:", queryVector.length);

  return result.points;
};
