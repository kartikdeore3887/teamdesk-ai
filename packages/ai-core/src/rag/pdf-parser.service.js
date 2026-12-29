
import { PDFParse } from "pdf-parse";
import { readFile } from "node:fs/promises";

export const extractPdfText = async (filePath) => {
  const buffer = await readFile(filePath);

  const parser = new PDFParse({ data: buffer });

  try {
    const result = await parser.getText();

    const pages = result.pages
      .map((page) => ({
        pageNumber: page.num,
        text: page.text.trim(),
      }))
      .filter((page) => page.text.length > 0);

    if (!pages.length) {
      throw new Error(
        "No readable text found in PDF. OCR may be required."
      );
    }

    return pages;
  } finally {
    await parser.destroy();
  }
};
