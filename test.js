import { connectDB } from "./packages/database/mongodb.js";

const db = await connectDB();

// Database मधील सर्व collection names
const collections = await db.listCollections().toArray();

console.log("Collections:");
console.log(collections.map((c) => c.name));

// employees collection मधील records
const employees = await db
  .collection("employee")
  .find({})
  .toArray();

console.log("Total Employees:", employees.length);
console.log("Employee Records:", employees);