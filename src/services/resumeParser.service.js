import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

export const parseResumePDF = async (file) => {
  if (!file) {
    throw new Error("No file uploaded");
  }

  const data = await pdfParse(file.buffer);

  return data.text
    .replace(/\s+/g, " ")
    .trim();
};
