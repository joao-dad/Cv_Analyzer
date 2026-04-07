const fs = require("fs");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");

async function extractText(filePath, originalName) {

  // PDF
  if (originalName.toLowerCase().endsWith(".pdf")) {
    const buffer = fs.readFileSync(filePath);

    const data = await pdf(buffer);

    return data.text;
  }

  // DOCX
  if (originalName.toLowerCase().endsWith(".docx")) {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }

  return "Formato não suportado";
}

module.exports = { extractText };