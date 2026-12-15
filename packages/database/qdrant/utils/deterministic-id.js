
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


const input = {
  tenantId: "org-101",
  documentId: "doc-501",
  chunkIndex: 5,
};

const id1 = generateDeterministicId(input);
const id2 = generateDeterministicId(input);

console.log("ID 1:", id1);
console.log("ID 2:", id2);
console.log("Same ID:", id1 === id2);
console.log("UUID length:", id1.length);