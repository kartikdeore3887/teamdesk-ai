
import { extractMemories } from "./memory-extractor.js";

import {
  saveMemory,
  findSimilarMemories,
} from "../../../database/repositories/memory.repository.js";

// --------------------------------------------------
// Configuration
// --------------------------------------------------

const MAX_MESSAGE_LENGTH = 5000;

// Conservative threshold for semantic duplicate detection.
// We will calibrate this after testing real memories.
const SIMILARITY_DUPLICATE_THRESHOLD = 0.85;

// Selective extraction: avoid an LLM call for ordinary chat messages.

const MEMORY_CANDIDATE_PATTERN =
  /\b(remember|from now on|going forward|i am|i'm|im|my name is|call me|i work|my role|my job|my preference|i prefer|i like|i use|our company|our organization|our team|we use|i always)\b/i;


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
// With Semantic Duplicate Detection
// --------------------------------------------------

export const extractAndSaveMemories = async ({
  tenantId,
  userId,
  message,
}) => {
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
      duplicateCount: 0,
    };
  }

  const normalizedMessage = message.trim();

  console.log("[MEMORY DEBUG] Message validation passed.");

  console.log(
    "[MEMORY DEBUG] Candidate check:",
    isMemoryCandidate(normalizedMessage),
  );

  if (normalizedMessage.length > MAX_MESSAGE_LENGTH) {
    console.log("[MEMORY DEBUG] Skipped: Message too long.");

    return {
      success: true,
      skipped: true,
      reason: "Message exceeds memory extraction limit.",
      savedCount: 0,
      duplicateCount: 0,
    };
  }

  if (!isMemoryCandidate(normalizedMessage)) {
    console.log("[MEMORY DEBUG] Skipped: No memory candidate.");

    return {
      success: true,
      skipped: true,
      reason: "No memory candidate detected.",
      savedCount: 0,
      duplicateCount: 0,
    };
  }

  if (containsSensitiveInformation(normalizedMessage)) {
    console.log("[MEMORY DEBUG] Skipped: Sensitive information.");

    return {
      success: true,
      skipped: true,
      reason: "Sensitive information detected.",
      savedCount: 0,
      duplicateCount: 0,
    };
  }

  // --------------------------------------------------
  // Extract Memories
  // --------------------------------------------------

  console.log("[MEMORY DEBUG] Calling memory extractor...");

  let extractedMemories = [];

  try {
    extractedMemories = await extractMemories(normalizedMessage);

    console.log(
      "[MEMORY DEBUG] Extracted count:",
      extractedMemories.length,
    );
  } catch (error) {
    console.error(
      "[MEMORY DEBUG] Extraction failed:",
      error.message,
    );

    return {
      success: false,
      skipped: false,
      reason: "Memory extraction failed.",
      savedCount: 0,
      duplicateCount: 0,
      failedCount: 1,
    };
  }

  // --------------------------------------------------
  // Save Memories with Duplicate Detection
  // --------------------------------------------------

  let savedCount = 0;
  let duplicateCount = 0;
  let failedCount = 0;

  for (const memory of extractedMemories) {
    if (
      !memory ||
      typeof memory.content !== "string" ||
      !memory.content.trim()
    ) {
      console.log("[MEMORY DEBUG] Skipped: Invalid memory content.");
      continue;
    }

    if (containsSensitiveInformation(memory.content)) {
      console.log("[MEMORY DEBUG] Skipped: Sensitive memory.");
      continue;
    }

    try {
      // Step 1: Find semantically similar memories
      const similarMemories = await findSimilarMemories({
        tenantId,
        userId,
        memoryType: memory.memoryType,
        content: memory.content,
        scope: "user",
        limit: 5,
      });

      const bestMatch = similarMemories[0];

      // Step 2: Check duplicate threshold
      if (
        bestMatch &&
        bestMatch.similarityScore >= SIMILARITY_DUPLICATE_THRESHOLD
      ) {
        duplicateCount++;

        console.log("[MEMORY DEBUG] Duplicate detected:", {
          content: memory.content,
          matchedContent: bestMatch.content,
          similarityScore: bestMatch.similarityScore,
        });

        continue;
      }

      // Step 3: Save as a new memory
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

      console.log("[MEMORY DEBUG] New memory saved successfully.");
    } catch (error) {
      failedCount++;

      console.error(
        "[MEMORY DEBUG] Memory processing failed:",
        error.message,
      );
    }
  }

  // --------------------------------------------------
  // Final Result
  // --------------------------------------------------

  const result = {
    extractedCount: extractedMemories.length,
    savedCount,
    duplicateCount,
    failedCount,
  };

  console.log("[MEMORY DEBUG] Final result:", result);

  return {
    success: failedCount === 0,
    skipped: false,
    ...result,
  };
};
