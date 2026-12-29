import {
  createDocumentService,
  deleteDocumentService,
} from "./documents.service.js";

import {
  indexDocument,
} from "../../../../../packages/ai-core/src/services/document-indexing.service.js";

export const uploadDocument = async (req, res, next) => {
  try {
    const file = req.file;
    const { userId, tenantId } = req.user;

    if (!file || !userId || !tenantId) {
      return res.status(400).json({
        success: false,
        message: "File, user ID or tenant ID not found",
      });
    }

    // Step 1: Create document in MongoDB
    const document = await createDocumentService({
      file,
      userId,
      tenantId,
    });

    // Step 2: Index document
    const indexingResult = await indexDocument({
      tenantId,
      documentId: document.documentId,
      userId,
      filePath: document.filePath,
    });

    // Step 3: Send success response
    return res.status(201).json({
      success: true,
      message: "Document uploaded and indexed successfully",
      data: {
        documentId: document.documentId,
        fileName: document.fileName,
        status: "completed",
        totalChunks: indexingResult.totalChunks,
        totalVectors: indexingResult.totalVectors,
      },
    });

  } catch (error) {
    next(error);
  }
};

export const removeDocument = async (req, res, next) => {
  try {
    const { tenantId } = req.user;
    const { documentId } = req.params;

  if (!tenantId || !documentId) {
  return res.status(400).json({
    success: false,
    message: "Tenant ID or document ID missing",
  });
}

const result = await deleteDocumentService({
  tenantId,
  documentId,
});

    return res.status(200).json({
      success: true,
      message: "Document deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};