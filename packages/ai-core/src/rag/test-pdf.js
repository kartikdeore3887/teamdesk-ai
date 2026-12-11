import { extractPdfText } from "./pdf-parser.service.js";
import { splitTextIntoChunks } from "./text-chunker.service.js";

const path =
  "../../../../apps/api/src/uploads/documents/6ecb54a4-bbbf-46b3-90cb-4f8094f550dd.pdf";
const text = await extractPdfText(path);

const splitText =  splitTextIntoChunks(  "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  10,
  2);

console.log(text);
console.log("split text:",splitText)
