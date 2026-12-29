import { randomUUID } from "node:crypto";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  createDocument,
  getDocumentById,
  getDeletingDocuments,
  claimDocumentForDeletion,
  deleteDocument,
  
} from "../../../../../packages/database/repositories/document.repository.js";

import { deleteDocumentVectors } from "../../../../../packages/database/qdrant/repositories/vector.repository.js";

const currentFilePath = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFilePath);

const uploadDir = path.resolve(currentDir, "../../uploads/documents");

export const createDocumentService = async ({ userId, tenantId, file }) => {
  try {
    const documentId = randomUUID();

    const document = await createDocument({
      userId,
      tenantId,
      documentId,
      fileName: file.originalname,
      storageKey: file.filename,
      mimeType: file.mimetype,
      fileSize: file.size,
    });

    return {
      ...document,
      filePath: file.path,
    };
  } catch (error) {
    try {
      if (file?.path) {
        await unlink(file.path);
      }
    } catch (cleanupError) {
      console.error("File cleanup failed:", cleanupError.message);
    }

    throw error;
  }
};

export const deleteDocumentService = async ({ tenantId, documentId }) => {
  if (!tenantId || !documentId) {
    throw new Error("Tenant ID or document ID missing");
  }

  const document = await getDocumentById(tenantId, documentId);

  if (!document) {
    const error = new Error("Document not found");
    error.statusCode = 404;
    throw error;
  }

  if (
    !document.storageKey ||
    path.basename(document.storageKey) !== document.storageKey
  ) {
    throw new Error("Invalid document storage key");
  }

// Step 1: Atomically claim document for deletion
const claimed = await claimDocumentForDeletion(
  tenantId,
  documentId
);

if (!claimed) {
  const error = new Error(
    "Document is currently processing or cannot be deleted."
  );
  error.statusCode = 409;
  throw error;
}

  // Step 2: Delete Qdrant vectors
  await deleteDocumentVectors(tenantId, documentId);

  // Step 3: Delete physical PDF
  const filePath = path.join(uploadDir, document.storageKey);

  try {
    await unlink(filePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }

  // Step 4: Delete MongoDB record
  await deleteDocument(tenantId, documentId);

  return {
    documentId,
    deleted: true,
  };
};

export const recoverDeletingDocuments = async () => {
  const documents = await getDeletingDocuments();

  const results = [];

  for (const document of documents) {
    try {
      const { tenantId, documentId, storageKey } = document;

      if (!tenantId || !documentId) {
        throw new Error("Invalid tenant ID or document ID");
      }

      if (!storageKey || path.basename(storageKey) !== storageKey) {
        throw new Error("Invalid document storage key");
      }

      // Step 1: Delete Qdrant vectors
      await deleteDocumentVectors(tenantId, documentId);

      // Step 2: Delete physical PDF
      const filePath = path.join(uploadDir, storageKey);

      try {
        await unlink(filePath);
      } catch (error) {
        if (error.code !== "ENOENT") {
          throw error;
        }
      }

      // Step 3: Delete MongoDB record
      await deleteDocument(tenantId, documentId);

      results.push({
        documentId,
        recovered: true,
      });
    } catch (error) {
      console.error(
        `Document recovery failed: ${document.documentId}`,
        error.message,
      );

      results.push({
        documentId: document.documentId,
        recovered: false,
        error: error.message,
      });
    }
  }

  return results;
};
