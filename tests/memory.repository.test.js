import test from "node:test";
import assert from "node:assert/strict";
import { updateMemory } from "../packages/database/repositories/memory.repository.js";

test("updateMemory should reject when memory does not exist", async () => {
  await assert.rejects(
    updateMemory({
      tenantId: "tenant-123",
      userId: "user-123",
      memoryId: "507f1f77bcf86cd799439011",
      memoryType: "preference",
      content: "Updated content",
    }),
    {
      message: "Memory not found or access denied.",
    },
  );
});