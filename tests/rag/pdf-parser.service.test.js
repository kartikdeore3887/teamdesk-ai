
import test from "node:test";
import assert from "node:assert/strict";

import { extractPdfText } from "../../packages/ai-core/src/rag/pdf-parser.service.js";

const PDF_PATH =
  "./apps/api/src/uploads/documents/0aabcbab-d96e-4542-b180-1ce348d07442.pdf";

test("should extract page-wise text from PDF", async () => {
  const pages = await extractPdfText(PDF_PATH);

  assert.ok(Array.isArray(pages));
  assert.ok(pages.length > 0);

  for (const page of pages) {
    assert.equal(typeof page.pageNumber, "number");
    assert.ok(page.pageNumber > 0);
    assert.equal(typeof page.text, "string");
    assert.ok(page.text.length > 0);
  }
});

test("should return sequential page numbers", async () => {
  const pages = await extractPdfText(PDF_PATH);

  const pageNumbers = pages.map((page) => page.pageNumber);

  assert.deepEqual(
    pageNumbers,
    Array.from({ length: pages.length }, (_, index) => index + 1)
  );
});
