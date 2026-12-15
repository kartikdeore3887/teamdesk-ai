
import { randomUUID } from "node:crypto";
import { unlink } from "node:fs/promises";

import {
  createDocument,
} from "../../../../../packages/database/repositories/document.repository.js";

export const createDocumentService = async ({
  userId,
  tenantId,
  file,
}) => {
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
      console.error(
        "File cleanup failed:",
        cleanupError.message
      );
    }

    throw error;
  }
};
