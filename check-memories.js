import { connectDB } from "./packages/database/mongodb.js";

const db = await connectDB();

const memories = await db
  .collection("agent_memories")
  .find(
    {},
    {
      projection: {
        _id: 0,
        userId: 1,
        content: 1,
        memoryType: 1,
        scope: 1,
        status: 1,
        createdAt: 1,
      },
    }
  )
  .sort({ createdAt: -1 })
  .limit(10)
  .toArray();

console.log(JSON.stringify(memories, null, 2));

process.exit(0);
