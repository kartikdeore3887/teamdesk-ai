
import { retrieveRelevantChunks } from "./retrieval.service.js";
import { generateAnswer } from "./answer-generation.service.js";

import {
    getConversationById,
    saveMessage
} from "../../../database/repositories/chat.repository.js";

export const generateRagChatResponse = async ({ tenantId, query, userId, conversationId }) => {
    if (
        !tenantId ||
        typeof tenantId !== "string" ||
        !tenantId.trim() ||
        !userId ||
        typeof userId !== "string" ||
        !userId.trim() ||
        !conversationId ||
        typeof conversationId !== "string" ||
        !conversationId.trim() ||
        !query ||
        typeof query !== "string" ||
        !query.trim()
    ) {
        throw new Error("Invalid tenant ID, user ID, conversation ID or query");
    }

    const conversation = await getConversationById({
        tenantId: tenantId.trim(),
        userId: userId.trim(),
        conversationId: conversationId.trim()
    })

    if (!conversation) {
        throw new Error("Conversation not found or access denied");
    }

    await saveMessage({
        tenantId: tenantId.trim(),
        userId: userId.trim(),
        conversationId: conversationId.trim(),
        role: "user",
        content: query.trim()
    });

    const chunks = await retrieveRelevantChunks({
        tenantId: tenantId.trim(),
        query: query.trim()
    });



    const result = await generateAnswer({
        query: query.trim(),
        relevantChunks: chunks
    });

    await saveMessage({
        tenantId: tenantId.trim(),
        userId: userId.trim(),
        conversationId: conversationId.trim(),
        role: "assistant",
        content: result.answer
    });

    return result;
};
