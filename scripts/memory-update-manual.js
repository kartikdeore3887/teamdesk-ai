import {
  getUserMemories,
  archiveMemory,
} from "./packages/database/repositories/memory.repository.js";

const tenantId = "6b1d0d3b36c4018252966828";
const userId = "6b1d0d3b36c4018252966827";

const memories = await getUserMemories({
  tenantId,
  userId,
  limit: 10,
});

const memory = memories.find(
  (item) => item.status === "active"
);

if (!memory) {
  console.log("No active memory found.");
  process.exit(0);
}

const result = await archiveMemory({
  tenantId,
  userId,
  memoryId: memory._id,
});

console.log("Archive result:", result);