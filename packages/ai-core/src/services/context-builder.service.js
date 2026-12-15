
export const buildContext = (relevantChunks) => {
    if (!Array.isArray(relevantChunks)) {
        throw new Error("Relevant chunks must be an array");
    }

    const context = relevantChunks
        .map((item) => item.content)
        .join("\n\n");

    const sources = relevantChunks.map((item) => ({
        documentId: item.documentId,
        chunkIndex: item.chunkIndex,
        score: item.score,
    }));

    return {
        context,
        sources,
    };
};
