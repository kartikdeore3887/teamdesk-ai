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

  // Step 2: Normalize text
  const normalizedText = text.replace(/\r\n/g, "\n");

  const chunks = [];
  let start = 0;

  // Step 3: Find the best boundary
  const findBoundary = (start, hardEnd) => {
    const minEnd = start + Math.floor(chunkSize * 0.5);
    const window = normalizedText.slice(minEnd, hardEnd);

    const patterns = [
      /\n\s*\n/g, // Paragraph boundary
      /[.!?]["')\]]*\s+/g, // Sentence boundary
      /\s+/g, // Word boundary
    ];

    for (const pattern of patterns) {
      let match;
      let lastMatch = null;

      while ((match = pattern.exec(window)) !== null) {
        lastMatch = match;
      }

      if (lastMatch) {
        return minEnd + lastMatch.index + lastMatch[0].length;
      }
    }

    return hardEnd;
  };

  // Step 4: Create chunks
  while (start < normalizedText.length) {
    const hardEnd = Math.min(start + chunkSize, normalizedText.length);

    let end = hardEnd;

    if (hardEnd < normalizedText.length) {
      end = findBoundary(start, hardEnd);
    }

    const chunk = normalizedText.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= normalizedText.length) {
      break;
    }

    // Step 5: Apply word-aware overlap
let nextStart = end - chunkOverlap;

// Move forward only if a word boundary exists
while (
  nextStart < end &&
  nextStart > 0 &&
  !/\s/.test(normalizedText[nextStart - 1])
) {
  nextStart++;
}

// If no word boundary exists, preserve character-based overlap
if (nextStart >= end) {
  nextStart = end - chunkOverlap;
}

start = nextStart;
  }

  return chunks;
};
