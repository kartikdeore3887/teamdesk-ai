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

export const deleteDocument = async (tenantId, documentId) => {
  const db = await connectDB();

  const result = await db.collection("documents").deleteOne({
    tenantId,
    documentId,
  });

  return result;
};

export const getDeletingDocuments = async () => {
  const db = await connectDB();

  const documents = await db
    .collection("documents")
    .find({
      status: "deleting",
    })
    .toArray();

  return documents;
};



export const claimDocumentForIndexing = async (tenantId, documentId) => {
  const db = await connectDB();

  const result = await db.collection("documents").updateOne(
    {
      tenantId,
      documentId,
      status: {
        $in: ["uploaded", "failed"],
      },
    },
    {
      $set: {
        status: "processing",
        updatedAt: new Date(),
      },
    }
  );

  return result.modifiedCount === 1;
};


export const claimDocumentForDeletion = async (tenantId, documentId) => {
  const db = await connectDB();

  const result = await db.collection("documents").updateOne(
    {
      tenantId,
      documentId,
      status: {
        $in: ["uploaded", "completed", "failed"],
      },
    },
    {
      $set: {
        status: "deleting",
        updatedAt: new Date(),
      },
    }
  );

  return result.modifiedCount === 1;
};


export const updateDocumentStatusIfCurrent = async (
  tenantId,
  documentId,
  currentStatus,
  nextStatus
) => {
  const db = await connectDB();

  const result = await db.collection("documents").updateOne(
    {
      tenantId,
      documentId,
      status: currentStatus,
    },
    {
      $set: {
        status: nextStatus,
        updatedAt: new Date(),
      },
    }
  );

  return result.modifiedCount === 1;
};

