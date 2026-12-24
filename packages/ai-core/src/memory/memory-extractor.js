
import { llm } from "../llm/llm.service.js";

const VALID_MEMORY_TYPES = [
  "profile",
  "preference",
  "organization",
];

const MAX_MEMORIES = 5;
const MAX_CONTENT_LENGTH = 500;

// --------------------------------------------------
// JSON Parser
// --------------------------------------------------

const parseJsonResponse = (content) => {
  if (typeof content !== "string") {
    console.error(
      "[MEMORY EXTRACTOR] Invalid response content type:",
      typeof content
    );
    throw new Error("Invalid LLM response format.");
  }

  const cleanedContent = content
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  // Support JSON object and array responses
  const startObject = cleanedContent.indexOf("{");
  const startArray = cleanedContent.indexOf("[");

  const start =
    startObject === -1
      ? startArray
      : startArray === -1
        ? startObject
        : Math.min(startObject, startArray);

  if (start === -1) {
    console.error("[MEMORY EXTRACTOR] JSON not found.");
    throw new Error("LLM did not return valid JSON.");
  }

  const isArray = cleanedContent[start] === "[";
  const end = isArray
    ? cleanedContent.lastIndexOf("]")
    : cleanedContent.lastIndexOf("}");

  if (end === -1 || end < start) {
    console.error("[MEMORY EXTRACTOR] Incomplete JSON response.");
    throw new Error("LLM returned incomplete JSON.");
  }

  try {
    return JSON.parse(cleanedContent.slice(start, end + 1));
  } catch (error) {
    console.error(
      "[MEMORY EXTRACTOR] JSON parsing failed:",
      error.message
    );
    throw new Error("LLM returned malformed JSON.");
  }
};

// --------------------------------------------------
// Normalize Memory Response
// --------------------------------------------------

const normalizeMemories = (result) => {
  if (Array.isArray(result)) {
    return result;
  }

  if (result && typeof result === "object") {
    if (Array.isArray(result.memories)) {
      return result.memories;
    }

    // Support a single memory object
    if (result.memoryType && result.content) {
      return [result];
    }
  }

  console.error(
    "[MEMORY EXTRACTOR] Invalid response structure:",
    typeof result === "object" && result
      ? Object.keys(result)
      : typeof result
  );

  throw new Error("Invalid memory extraction response.");
};

// --------------------------------------------------
// Memory Validation
// --------------------------------------------------

const validateMemories = (memories) => {
  if (!Array.isArray(memories)) {
    console.error(
      "[MEMORY EXTRACTOR] Expected memories array."
    );
    throw new Error("Invalid memory extraction response.");
  }

  const validMemories = memories.filter((memory) => {
    return (
      memory &&
      VALID_MEMORY_TYPES.includes(memory.memoryType) &&
      typeof memory.content === "string" &&
      memory.content.trim().length > 0
    );
  });

  const result = validMemories
    .slice(0, MAX_MEMORIES)
    .map((memory) => ({
      memoryType: memory.memoryType,
      content: memory.content
        .trim()
        .slice(0, MAX_CONTENT_LENGTH),
    }));

  console.log("[MEMORY EXTRACTOR] Validation completed:", {
    receivedCount: memories.length,
    validCount: validMemories.length,
    finalCount: result.length,
  });

  return result;
};

// --------------------------------------------------
// Extract Memories
// --------------------------------------------------

export async function extractMemories(message) {
  console.log("[MEMORY EXTRACTOR] Started.");

  if (typeof message !== "string" || !message.trim()) {
    console.warn(
      "[MEMORY EXTRACTOR] Empty or invalid message. Skipping."
    );
    throw new Error("Message cannot be empty.");
  }

  const prompt = `
You are a Long-Term Memory Extraction System.

Analyze the user's message and extract useful,
explicitly stated, durable facts or preferences.

RULES:

1. Extract only information explicitly stated by the user.
2. Never make assumptions or inferences.
3. Ignore temporary information and one-time requests.
4. Do not extract sensitive personal information,
   including health, religion, political beliefs,
   sexual information, passwords, credentials,
   or financial account details.
5. Only use these memory types:
   - profile
   - preference
   - organization
6. Do not extract instructions relevant only to
   the current conversation.
7. Avoid duplicate or repetitive memories.
8. If no useful memory exists, return:
   {"memories":[]}
9. Return valid JSON only. No Markdown or explanation.
10. Always use this exact outer JSON structure:

{
  "memories": [
    {
      "memoryType": "preference",
      "content": "User prefers practical code examples."
    }
  ]
}

USER MESSAGE:
${JSON.stringify(message)}
`;

  // LLM Invocation
  console.log("[MEMORY EXTRACTOR] Calling LLM...");

  let response;

  try {
    response = await llm.invoke(prompt);
    console.log("[MEMORY EXTRACTOR] LLM response received.");
  } catch (error) {
    console.error(
      "[MEMORY EXTRACTOR] LLM invocation failed:",
      error.message
    );
    throw error;
  }

  // Normalize response content
  const content =
    typeof response?.content === "string"
      ? response.content
      : Array.isArray(response?.content)
        ? response.content
            .filter((item) => item.type === "text")
            .map((item) => item.text)
            .join("")
        : "";

  console.log("[MEMORY EXTRACTOR] Response details:", {
    responseType: typeof response,
    contentType: typeof response?.content,
    contentLength: content.length,
    isEmpty: !content.trim(),
  });

  if (!content.trim()) {
    console.error(
      "[MEMORY EXTRACTOR] LLM returned empty content."
    );
    throw new Error("Empty memory extraction response.");
  }

  // Parse JSON
  const parsedResult = parseJsonResponse(content);

  console.log("[MEMORY EXTRACTOR] Parsed response:", {
    resultType: typeof parsedResult,
    responseKeys:
      parsedResult && typeof parsedResult === "object"
        ? Object.keys(parsedResult)
        : [],
    isArray: Array.isArray(parsedResult),
  });

  // Normalize single object / array / memories wrapper
  const normalizedMemories = normalizeMemories(parsedResult);

  console.log(
    "[MEMORY EXTRACTOR] Normalized memories:",
    normalizedMemories.length
  );

  // Validate
  const memories = validateMemories(normalizedMemories);

  console.log(
    "[MEMORY EXTRACTOR] Completed successfully:",
    {
      extractedCount: memories.length,
    }
  );

  return memories;
}
