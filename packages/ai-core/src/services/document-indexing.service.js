import { extractPdfText } from "../rag/pdf-parser.service.js";
import { splitTextIntoChunks } from "../rag/text-chunker.service.js";
import { generateEmbeddings } from "../rag/embeddings.service.js";

import {
  insertVector,
  deleteStaleChunks,
} from "../../../database/qdrant/repositories/vector.repository.js";

import {
  claimDocumentForIndexing,
  updateDocumentStatusIfCurrent,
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
  // Step 1: Validate required inputs
  if (!tenantId || !documentId || !filePath) {
    throw new Error("Required document indexing fields are missing.");
  }

  // Step 2: Atomically claim document for indexing
  const claimed = await claimDocumentForIndexing(tenantId, documentId);

  if (!claimed) {
    const error = new Error(
      "Document is already processing or cannot be indexed.",
    );
    error.statusCode = 409;
    throw error;
  }

  try {
    // Step 1: Validate required inputs
    if (!tenantId || !documentId || !filePath) {
      throw new Error("Required document indexing fields are missing.");
    }

    // Step 3: Extract page-wise text from PDF
    const pages = await extractPdfText(filePath);

    if (!Array.isArray(pages) || !pages.length) {
      throw new Error("No readable text found in PDF.");
    }

    // Step 4: Generate chunks while preserving page numbers
    const chunks = [];
    let chunkIndex = 0;

    for (const page of pages) {
      const pageChunks = splitTextIntoChunks(
        page.text,
        CHUNK_SIZE,
        CHUNK_OVERLAP,
      );

      for (const content of pageChunks) {
        chunks.push({
          content,
          pageNumber: page.pageNumber,
          chunkIndex,
        });

        chunkIndex++;
      }
    }

    if (!chunks.length) {
      throw new Error("No chunks generated from PDF.");
    }

    // Step 5: Generate embeddings
    const chunkContents = chunks.map((chunk) => chunk.content);
    const vectors = await generateEmbeddings(chunkContents);

    // Step 6: Validate generated embeddings
    const isValidEmbeddings =
      Array.isArray(vectors) &&
      vectors.length === chunks.length &&
      vectors.every(
        (vector) =>
          Array.isArray(vector) &&
          vector.length === VECTOR_DIMENSIONS &&
          vector.every(Number.isFinite),
      );

    if (!isValidEmbeddings) {
      throw new Error("Invalid embeddings generated.");
    }

    // Step 7: Store vectors with page metadata
    for (let i = 0; i < chunks.length; i++) {
      await insertVector({
        tenantId,
        documentId,
        content: chunks[i].content,
        vector: vectors[i],
        chunkIndex: chunks[i].chunkIndex,
        pageNumber: chunks[i].pageNumber,
      });
    }

    // Step 8: Delete stale chunks
    const cleanupResult = await deleteStaleChunks(
      tenantId,
      documentId,
      chunks.length,
    );

    // Step 9: Mark document as completed
    const completed = await updateDocumentStatusIfCurrent(
      tenantId,
      documentId,
      "processing",
      "completed",
    );

    if (!completed) {
      throw new Error("Document status changed before indexing completed.");
    }

    return {
      success: true,
      tenantId,
      documentId,
      totalPages: pages.length,
      totalChunks: chunks.length,
      totalVectors: vectors.length,
      cleanupResult,
    };
  }  catch (error) {
    console.error("Document indexing failed:", error.message);

    try {
      const markedFailed = await updateDocumentStatusIfCurrent(
        tenantId,
        documentId,
        "processing",
        "failed"
      );

      if (!markedFailed) {
        console.warn(
          "Document status changed before failure update."
        );
      }
    } catch (statusError) {
      console.error(
        "Failed to update document status:",
        statusError.message
      );
    }

    throw error;
  }

};
