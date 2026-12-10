
import { connectDB } from "../mongodb.js";
import { ObjectId } from "mongodb";

export const findUserByEmail = async (email) => {
  const db = await connectDB();

  const user = await db.collection("users").findOne({
    email: email.toLowerCase().trim(),
  });

  return user;
};



export const findUserById = async (userId) => {
  if (!ObjectId.isValid(userId)) {
    throw new Error("Invalid user ID");
  }

  const db = await connectDB();

  const user = await db.collection("users").findOne(
    {
      _id: new ObjectId(userId),
    },
    {
      projection: {
        passwordHash: 0,
      },
    }
  );

  return user;
};

export const createUser = async (name, email, passwordHash) => {
  const db = await connectDB();

  const now = new Date();

  const user = {
    name,
    email: email.toLowerCase().trim(),
    passwordHash,
    status: "active",
    emailVerifiedAt: null,
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection("users").insertOne(user);
  return result.insertedId;
};
