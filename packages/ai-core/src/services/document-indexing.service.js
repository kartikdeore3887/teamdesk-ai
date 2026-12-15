
import { extractPdfText } from "../rag/pdf-parser.service.js";
import { splitTextIntoChunks } from "../rag/text-chunker.service.js";
import { generateEmbeddings } from "../rag/embeddings.service.js";

import {
  insertVector,
  deleteStaleChunks,
} from "../../../database/qdrant/repositories/vector.repository.js";

import {
  updateDocumentStatus,
} from "../../../database/repositories/document.repository.js";

const CHUNK_SIZE = 500;
const CHUNK_OVERLAP = 50;
const VECTOR_DIMENSIONS = 768;

export const indexDocument = async ({
  tenantId,
  documentId,
  userId,
  filePath,
}) => {
  try {
    // Step 1: Validate required inputs
    if (!tenantId || !documentId || !filePath) {
      throw new Error("Required document indexing fields are missing.");
    }

    // Step 2: Update document status
    await updateDocumentStatus(
      tenantId,
      documentId,
      "processing"
    );

    // Step 3: Extract text from PDF
    const extractedText = await extractPdfText(filePath);

    if (!extractedText?.trim()) {
      throw new Error("No readable text found in PDF.");
    }

    // Step 4: Split extracted text into chunks
    const chunks = splitTextIntoChunks(
      extractedText,
      CHUNK_SIZE,
      CHUNK_OVERLAP
    );

    if (!chunks.length) {
      throw new Error("No chunks generated from PDF.");
    }

    // Step 5: Generate embeddings
    const vectors = await generateEmbeddings(chunks);

    // Step 6: Validate generated embeddings
    const isValidEmbeddings =
      Array.isArray(vectors) &&
      vectors.length === chunks.length &&
      vectors.every(
        (vector) =>
          Array.isArray(vector) &&
          vector.length === VECTOR_DIMENSIONS &&
          vector.every(Number.isFinite)
      );

    if (!isValidEmbeddings) {
      throw new Error("Invalid embeddings generated.");
    }

    // Step 7: Store vectors in Qdrant
    for (let i = 0; i < chunks.length; i++) {
      await insertVector({
        tenantId,
        documentId,
        content: chunks[i],
        vector: vectors[i],
        chunkIndex: i,
      });
    }

    // Step 8: Delete stale chunks
    const cleanupResult = await deleteStaleChunks(
      tenantId,
      documentId,
      chunks.length
    );

    // Step 9: Mark document as completed
    await updateDocumentStatus(
      tenantId,
      documentId,
      "completed"
    );

    return {
      success: true,
      tenantId,
      documentId,
      totalChunks: chunks.length,
      totalVectors: vectors.length,
      cleanupResult,
    };

  } catch (error) {
    console.error(
      "Document indexing failed:",
      error.message
    );

    try {
      await updateDocumentStatus(
        tenantId,
        documentId,
        "failed"
      );
    } catch (statusError) {
      console.error(
        "Failed to update document status:",
        statusError.message
      );
    }

    throw error;
  }
};
