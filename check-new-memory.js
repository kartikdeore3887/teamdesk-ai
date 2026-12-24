import { connectDB } from "./packages/database/mongodb.js";

const db = await connectDB();

const memories = await db.collection("agent_memories")
  .find(
    { content: /short, practical code examples/i },
    {
      projection: {
        _id: 0,
        userId: 1,
        tenantId: 1,
        content: 1,
        memoryType: 1,
        scope: 1,
        status: 1,
        createdAt: 1,
      },
    }
  )
  .toArray();

console.log(JSON.stringify(memories, null, 2));

process.exit(0);