import { connectDB } from "../mongodb.js";

export const createDocument = async ({
  userId,
  tenantId,
  documentId,
  fileName,
  storageKey,
  mimeType,
  fileSize,
}) => {
  const db = await connectDB();

  if (!userId || !tenantId || !documentId || !fileName || !storageKey) {
    throw new Error("Required document fields are missing");
  }

  const now = new Date();

  const document = {
    userId,
    tenantId,
    documentId,
    fileName,
    storageKey,
    mimeType,
    fileSize,
    status: "uploaded",
    createdAt: now,
    updatedAt: now,
  };

  const result = await db.collection("documents").insertOne(document);

  return {
    _id: result.insertedId,
    ...document,
  };
};

export const getDocumentById = async (tenantId, documentId) => {
  const db = await connectDB();

  const document = await db.collection("documents").findOne({
    tenantId,
    documentId,
  });

  return document;
};

export const updateDocumentStatus = async (tenantId, documentId, status) => {
  const db = await connectDB();

  const now = new Date();

  const result = await db.collection("documents").updateOne(
    {
      tenantId,
      documentId,
    },
    {
      $set: {
        status,
        updatedAt: now,
      },
    },
  );

  return result;
};

export const deleteDocument = async (tenantId, documentId) => {
  const db = await connectDB();

  const result = await db.collection("documents").deleteOne({
    tenantId,
    documentId,
  });

  return result;
};
