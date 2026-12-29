import { createHash } from "node:crypto";

export const generateDeterministicId = ({
  tenantId,
  documentId,
  chunkIndex,
}) => {
  const input = `${tenantId}:${documentId}:${chunkIndex}`;

  const hash = createHash("sha256")
    .update(input)
    .digest("hex");

  const hex = hash.slice(0, 32).split("");

  hex[12] = "5";

  hex[16] = ((parseInt(hex[16], 16) & 0x3) | 0x8)
    .toString(16);

  const uuidHex = hex.join("");

  return [
    uuidHex.slice(0, 8),
    uuidHex.slice(8, 12),
    uuidHex.slice(12, 16),
    uuidHex.slice(16, 20),
    uuidHex.slice(20, 32),
  ].join("-");
};
