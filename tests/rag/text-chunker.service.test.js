import test from "node:test";
import assert from "node:assert/strict";
import { splitTextIntoChunks } from "../../packages/ai-core/src/rag/text-chunker.service.js";

test("should reject invalid input", () => {
  assert.throws(() => splitTextIntoChunks(""));
  assert.throws(() => splitTextIntoChunks(null));
  assert.throws(() => splitTextIntoChunks("Hello", 0, 0));
  assert.throws(() => splitTextIntoChunks("Hello", 100, 100));
});

test("should return one chunk when text is smaller than chunk size", () => {
  const result = splitTextIntoChunks("Hello world", 100, 10);

  assert.equal(result.length, 1);
  assert.equal(result[0], "Hello world");
});

test("should split long text into multiple chunks", () => {
  const text = "A".repeat(1200);

  const result = splitTextIntoChunks(text, 500, 50);

  assert.equal(result.length, 3);
  assert.equal(result[0].length, 500);
  assert.equal(result[1].length, 500);
  assert.equal(result[2].length, 300);
});

test("should preserve overlap between consecutive chunks", () => {
  const text = "A".repeat(1000);

  const result = splitTextIntoChunks(text, 500, 50);

  assert.equal(result[0].slice(-50), result[1].slice(0, 50));
});



test("should prefer paragraph boundaries when splitting", () => {
  const text = `${"A".repeat(300)}\n\n${"B".repeat(300)}`;

  const result = splitTextIntoChunks(text, 500, 50);

  assert.ok(result.length > 1);
  assert.ok(result[0].length < 500);
  assert.ok(result.every((chunk) => chunk.length <= 500));
});

test("should prefer sentence boundaries when splitting", () => {
  const text = `${"A".repeat(300)}. ${"B".repeat(300)}.`;

  const result = splitTextIntoChunks(text, 500, 50);

  assert.ok(result.length > 1);
  assert.ok(result[0].endsWith("."));
  assert.ok(result.every((chunk) => chunk.length <= 500));
});


test("should keep every chunk within the maximum chunk size", () => {
  const text = Array.from(
    { length: 20 },
    (_, index) => `Sentence number ${index + 1} has some sample content.`,
  ).join(" ");

  const result = splitTextIntoChunks(text, 100, 20);

  assert.ok(result.length > 1);
  assert.ok(result.every((chunk) => chunk.length <= 100));
});

test("should normalize Windows line endings", () => {
  const text = "First paragraph.\r\n\r\nSecond paragraph.";

  const result = splitTextIntoChunks(text, 100, 10);

  assert.equal(result.length, 1);
  assert.ok(!result[0].includes("\r"));
  assert.ok(result[0].includes("First paragraph."));
  assert.ok(result[0].includes("Second paragraph."));
});

test("should handle text containing multiple paragraphs", () => {
  const text = [
    "First paragraph contains important information.",
    "Second paragraph contains additional information.",
    "Third paragraph contains final information.",
  ].join("\n\n");

  const result = splitTextIntoChunks(text, 70, 10);

  assert.ok(result.length > 1);
  assert.ok(result.every((chunk) => chunk.length <= 70));
});

test("should handle a sentence longer than chunk size", () => {
  const text = "A".repeat(250);

  const result = splitTextIntoChunks(text, 100, 20);

  assert.ok(result.length > 1);
  assert.ok(result.every((chunk) => chunk.length <= 100));
});




test("should start overlapping chunks at word boundaries", () => {
  const text = Array.from(
    { length: 30 },
    (_, index) => `JavaScriptWord${index}`,
  ).join(" ");

  const result = splitTextIntoChunks(text, 100, 20);

  assert.ok(result.length > 1);

  for (let i = 1; i < result.length; i++) {
    assert.match(result[i], /^JavaScriptWord\d+/);
  }
});
