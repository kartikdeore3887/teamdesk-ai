
import { llm } from "../llm/llm.service.js";

export async function extractMemories(message) {
  if (!message?.trim()) {
    throw new Error("Message cannot be empty.");
  }

  const prompt = `
You are a Long-Term Memory Extraction System.

Analyze the user's message and extract useful,
durable facts or preferences.

Rules:
1. Extract only information explicitly stated by the user.
2. Do not make assumptions or inferences.
3. Ignore temporary information.
4. Do not extract sensitive personal information.
5. Only use these memory types:
   - profile
   - preference
   - organization
6. If there is no useful memory, return an empty array.
7. Return valid JSON only.

Expected format:
{
  "memories": [
    {
      "memoryType": "profile",
      "content": "User is a software developer."
    }
  ]
}

User message:
${JSON.stringify(message)}
`;

  const response = await llm.invoke(prompt);

  const content =
    typeof response.content === "string"
      ? response.content
      : JSON.stringify(response.content);

  const result = JSON.parse(content);

  if (!Array.isArray(result.memories)) {
    throw new Error("Invalid memory extraction response.");
  }

  return result.memories;
}
