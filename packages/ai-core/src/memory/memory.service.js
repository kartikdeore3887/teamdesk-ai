import { extractMemories } from "./memory-extractor.js";
import { saveMemory } from "../../../database/repositories/memory.repository.js";

// --------------------------------------------------
// Configuration
// --------------------------------------------------

const MAX_MESSAGE_LENGTH = 5000;

// Selective extraction: avoid an LLM call for ordinary chat messages.
const MEMORY_CANDIDATE_PATTERN =
  /\b(remember|from now on|going forward|i am|i'm|i work|my role|my job|my preference|i prefer|i like|i use|our company|our organization|our team|we use|i always)\b|मला .{1,80} आवडत[ेाी]/i;

// Conservative guard for sensitive information.
const SENSITIVE_INFORMATION_PATTERN =
  /\b(password|passwd|secret key|api key|access token|refresh token|private key|bank account|account number|credit card|debit card|cvv|aadhaar|aadhar|pan number|medical condition|diagnosis|religion|political affiliation|sexual orientation)\b/i;

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const isMemoryCandidate = (message) => {
  return MEMORY_CANDIDATE_PATTERN.test(message);
};

const containsSensitiveInformation = (content) => {
  return SENSITIVE_INFORMATION_PATTERN.test(content);
};

// --------------------------------------------------
// Extract and Save User Memories
// --------------------------------------------------

export const extractAndSaveMemories = async ({ tenantId, userId, message }) => {
  console.log("[MEMORY DEBUG] Extraction started.");

  if (!tenantId || !userId) {
    throw new Error("Tenant ID and User ID are required.");
  }

  if (typeof message !== "string" || !message.trim()) {
    console.log("[MEMORY DEBUG] Skipped: Empty message.");

    return {
      success: true,
      skipped: true,
      reason: "Empty message.",
      savedCount: 0,
    };
  }

  const normalizedMessage = message.trim();

  console.log("[MEMORY DEBUG] Message validation passed.");
  console.log(
    "[MEMORY DEBUG] Candidate check:",
    isMemoryCandidate(normalizedMessage)
  );

  if (normalizedMessage.length > MAX_MESSAGE_LENGTH) {
    console.log("[MEMORY DEBUG] Skipped: Message too long.");

    return {
      success: true,
      skipped: true,
      reason: "Message exceeds memory extraction limit.",
      savedCount: 0,
    };
  }

  if (!isMemoryCandidate(normalizedMessage)) {
    console.log("[MEMORY DEBUG] Skipped: No memory candidate.");

    return {
      success: true,
      skipped: true,
      reason: "No memory candidate detected.",
      savedCount: 0,
    };
  }

  if (containsSensitiveInformation(normalizedMessage)) {
    console.log("[MEMORY DEBUG] Skipped: Sensitive information.");

    return {
      success: true,
      skipped: true,
      reason: "Sensitive information detected.",
      savedCount: 0,
    };
  }

  console.log("[MEMORY DEBUG] Calling memory extractor...");

  let extractedMemories = [];

  try {
    extractedMemories = await extractMemories(normalizedMessage);

    console.log("[MEMORY DEBUG] Extracted count:", extractedMemories.length);
  } catch (error) {
    console.error("[MEMORY DEBUG] Extraction failed:", error.message);

    return {
      success: false,
      skipped: false,
      reason: "Memory extraction failed.",
      savedCount: 0,
      failedCount: 1,
    };
  }

  let savedCount = 0;
  let failedCount = 0;

  for (const memory of extractedMemories) {
    if (!memory?.content || containsSensitiveInformation(memory.content)) {
      continue;
    }

    try {
      await saveMemory({
        tenantId,
        userId,
        memoryType: memory.memoryType,
        content: memory.content,
        scope: "user",
        metadata: {
          source: "conversation",
        },
      });

      savedCount++;

      console.log("[MEMORY DEBUG] Memory saved successfully.");
    } catch (error) {
      failedCount++;

      console.error("[MEMORY DEBUG] Persistence failed:", error.message);
    }
  }

  console.log("[MEMORY DEBUG] Final result:", {
    extractedCount: extractedMemories.length,
    savedCount,
    failedCount,
  });

  return {
    success: failedCount === 0,
    skipped: false,
    extractedCount: extractedMemories.length,
    savedCount,
    failedCount,
  };
};
