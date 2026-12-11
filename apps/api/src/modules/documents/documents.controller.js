
import { createDocumentService } from "./documents.service.js";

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

    const document = await createDocumentService({
      file,
      userId,
      tenantId,
    });

    return res.status(201).json({
      success: true,
      message: "Document uploaded successfully",
      data: {
        documentId: document.documentId,
        fileName: document.fileName,
        mimeType: document.mimeType,
        fileSize: document.fileSize,
        status: document.status,
        createdAt: document.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
