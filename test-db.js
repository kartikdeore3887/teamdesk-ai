import { connectDB } from "./packages/database/mongodb.js";

const db = await connectDB();

console.log("Database name:", db.databaseName);
