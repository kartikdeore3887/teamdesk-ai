import { MongoClient } from "mongodb";
import dotenv from "dotenv";

import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
  throw new Error("MONGO URI is missing in .env file");
}

const client = new MongoClient(MONGO_URI);

export async function connectDB() {
  try {
    await client.connect();
    console.log("MongoDB Atlas connection Successfully !");

    const db = client.db("teamdesk_ai");
    return db;
  } catch (error) {
    console.error("MongoDB Connection failed:", error.message);
    throw error;
  }
}
