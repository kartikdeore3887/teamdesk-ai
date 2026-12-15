
import { llm } from "../llm/llm.service.js";
import { buildContext } from "./context-builder.service.js";

export const generateAnswer = async ({ query, relevantChunks }) => {
    if (!Array.isArray(relevantChunks)) {
        throw new Error("Relevant chunks must be an array");
    }

    if (!relevantChunks.length) {
        return {
            answer: "माफ करा, उपलब्ध documents मध्ये या प्रश्नाची माहिती नाही.",
            sources: [],
        };
    }

    // 1. Build context
    const { context, sources } = buildContext(relevantChunks);

    // 2. Prepare prompt
    const prompt = `
You are TeamDesk AI, an employee assistance assistant.

Answer the user's question using ONLY the context provided below.

If the answer is not available in the context, say that the information is not available in the uploaded documents.

Context:
${context}

User Question:
${query}

Answer:
`;

    // 3. Generate answer using Ollama
    const response = await llm.invoke(prompt);

    // 4. Return answer and sources
    return {
        answer: response.content,
        sources,
    };
};
