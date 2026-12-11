export const splitTextIntoChunks = (
  text,
  chunkSize = 500,
  chunkOverlap = 50,
) => {
  // Step 1: Input validation
  if (
    typeof text !== "string" ||
    !text.trim() ||
    !Number.isInteger(chunkSize) ||
    chunkSize <= 0 ||
    !Number.isInteger(chunkOverlap) ||
    chunkOverlap < 0 ||
    chunkOverlap >= chunkSize
  ) {
    throw new Error("Invalid text, chunkSize or chunkOverlap");
  }

  // Step 2: Initialize variables
  const chunks = [];
  let start = 0;

  // Step 3: Create chunks
  while (start < text.length) {
    const end = start + chunkSize;

    const chunk = text.slice(start, end);

    chunks.push(chunk);

    // Step 4: Stop when text is completed
    if (end >= text.length) {
      break;
    }

    // Step 5: Move to the next chunk
    start = end - chunkOverlap;
  }

  // Step 6: Return chunks
  return chunks;
};
const result = splitTextIntoChunks(
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  10,
  2
);

console.log(result);