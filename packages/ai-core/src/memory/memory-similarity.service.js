export const calculateCosineSimilarity = (vectorA, vectorB) => {
  // 1. Validate arrays
  if (!Array.isArray(vectorA) || !Array.isArray(vectorB)) {
    throw new Error("Invalid vectors. Expected arrays.");
  }

  // 2. Validate empty arrays
  if (vectorA.length === 0 || vectorB.length === 0) {
    throw new Error("Vectors cannot be empty.");
  }

  // 3. Validate equal dimensions
  if (vectorA.length !== vectorB.length) {
    throw new Error("Vector dimensions do not match.");
  }

  // 4. Validate numeric values
  if (
    !vectorA.every(Number.isFinite) ||
    !vectorB.every(Number.isFinite)
  ) {
    throw new Error("Vectors must contain only finite numbers.");
  }

  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;

  // 5. Calculate dot product and magnitudes
  for (let i = 0; i < vectorA.length; i++) {
    dotProduct += vectorA[i] * vectorB[i];

    magnitudeA += vectorA[i] ** 2;
    magnitudeB += vectorB[i] ** 2;
  }

  const finalMagnitudeA = Math.sqrt(magnitudeA);
  const finalMagnitudeB = Math.sqrt(magnitudeB);

  // 6. Handle zero vectors
  if (finalMagnitudeA === 0 || finalMagnitudeB === 0) {
    return 0;
  }

  // 7. Return cosine similarity
  return dotProduct / (finalMagnitudeA * finalMagnitudeB);
};