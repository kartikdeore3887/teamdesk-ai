
import { generateQueryEmbedding } from "../rag/embeddings.service.js";

import {
    searchSimilarVectors,
} from "../../../database/qdrant/repositories/vector.repository.js";

export const retrieveRelevantChunks = async ({
    tenantId,
    query,
    limit = 5,
    scoreThreshold = 0.3,
}) => {
    // 1. Validate tenantId
    if (!tenantId || typeof tenantId !== "string" || !tenantId.trim()) {
        throw new Error("Invalid tenant ID");
    }

    // 2. Validate query
    if (!query || typeof query !== "string" || !query.trim()) {
        throw new Error("Invalid query");
    }

    // 3. Validate limit
    if (!Number.isInteger(limit) || limit <= 0) {
        throw new Error("Limit must be a positive integer");
    }

    // 4. Validate scoreThreshold
    if (
        typeof scoreThreshold !== "number" ||
        !Number.isFinite(scoreThreshold) ||
        scoreThreshold < 0 ||
        scoreThreshold > 1
    ) {
        throw new Error("Score threshold must be between 0 and 1");
    }

    // 5. Generate query embedding
    const queryEmbedding = await generateQueryEmbedding(query.trim());

    // 6. Search similar vectors in Qdrant
    const similarVectors = await searchSimilarVectors({
        tenantId: tenantId.trim(),
        queryVector: queryEmbedding,
        limit,
        scoreThreshold,
    });

    // 7. Extract relevant content and similarity score
    const relevantChunks = similarVectors
        .map((item) => ({
            content: item.payload?.content,
            score: item.score,
            documentId: item.payload?.documentId,
            chunkIndex: item.payload?.chunkIndex,
        }))
        .filter(
            (item) =>
                typeof item.content === "string" &&
                item.content.trim()
        );

    console.log("Retrieved Chunks:", relevantChunks.length);

    // 8. Return relevant chunks
    return relevantChunks;
};
