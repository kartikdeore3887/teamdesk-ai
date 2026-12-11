import { MongoClient } from "mongodb";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
  throw new Error("MONGO URI is missing in .env file");
}

// MongoDB Client
const client = new MongoClient(MONGO_URI);

// Database connection
export async function connectDB() {
  try {
    await client.connect();

    const db = client.db("teamdesk_ai");

    return db;
  } catch (error) {
    console.error("MongoDB Connection failed:", error.message);
    throw error;
  }
}

// Initialize required collections
export async function initializeCollections() {
  const db = await connectDB();

  const collections = [
    "users",
    "organizations",
    "memberships",
    "legal_entities",
    "conversations",
    "messages",
    "agent_threads",
    "agent_memories",
    "documents",
  ];

  try {
    for (const collectionName of collections) {
      const exists = await db
        .listCollections({ name: collectionName })
        .hasNext();

      if (!exists) {
        await db.createCollection(collectionName);
      } else {
        console.log(`Collection '${collectionName}' already exists.`);
      }
    }
  } catch (error) {
    console.error("Collection initialization failed:", error.message);
    throw error;
  }
}

// Create database indexes
export async function createDatabaseIndexes() {
  const db = await connectDB();

  try {
    // Users indexes
    await db.collection("users").createIndex({ email: 1 }, { unique: true });

    // Organizations indexes
    await db
      .collection("organizations")
      .createIndex({ slug: 1 }, { unique: true });

    // Memberships indexes
    await db
      .collection("memberships")
      .createIndex({ tenantId: 1, userId: 1 }, { unique: true });

    // Conversations indexes
    await db.collection("conversations").createIndex({
      tenantId: 1,
      userId: 1,
      updatedAt: -1,
    });

    // Messages indexes
    await db.collection("messages").createIndex({
      tenantId: 1,
      conversationId: 1,
      createdAt: 1,
    });

    // Agent memories indexes
    await db.collection("agent_memories").createIndex({
      tenantId: 1,
      userId: 1,
    });

    // Document indexes

    // Unique document per tenant
    await db.collection("documents").createIndex(
      {
        tenantId: 1,
        documentId: 1,
      },
      {
        unique: true,
      },
    );

    // Tenant-wise document listing
    await db.collection("documents").createIndex({
      tenantId: 1,
      createdAt: -1,
    });

    console.log("MongoDB indexes created successfully!");
  } catch (error) {
    console.error("Database index creation failed:", error.message);
    throw error;
  }
}

// Close database connection
export async function closeDB() {
  try {
    await client.close();
    console.log("MongoDB connection closed.");
  } catch (error) {
    console.error("MongoDB disconnection failed:", error.message);
    throw error;
  }
}
