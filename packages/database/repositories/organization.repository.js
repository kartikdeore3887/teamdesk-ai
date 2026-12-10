import { connectDB } from "../mongodb.js";
import { ObjectId } from "mongodb";

export const createOrganization = async (
  organizationName,
  organizationMode,
) => {
  const db = await connectDB();

  const now = new Date();

  const organization = {
    name: organizationName.trim(),
    slug: organizationName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
    organizationMode,
    plan: "free",
    settings: {},
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection("organizations").insertOne(organization);

  return result.insertedId;
};

export const findOrganizationById = async (tenantId) => {
  if (!ObjectId.isValid(tenantId)) {
    throw new Error("Invalid Organization ID");
  }

  const db = await connectDB();

  const organization = await db.collection("organizations").findOne({
    _id: new ObjectId(tenantId),
  });

  return organization;
};
