import { PDFParse } from "pdf-parse";
import { readFile } from "node:fs/promises";

export const extractPdfText = async (filePath) => {
  const buffer = await readFile(filePath);

  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();
    const extractedText = result.text.trim();
    if (!extractedText) {
      throw new Error("No readable text found in PDF. OCR may be required.");
    }

    return extractedText;
  } finally {
    await parser.destroy();
  }
};

