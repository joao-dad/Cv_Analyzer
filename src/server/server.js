// 1. dotenv PRIMEIRO
require("dotenv").config();

// 2. imports
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");

const { extractText } = require("./utils/extractText");
const { analyzeWithAI } = require("./utils/ai");

// 3. criar app
const app = express();

// 4. middlewares
app.use(cors());
app.use(express.json());

// 5. upload config
const upload = multer({ dest: "uploads/" });

// 6. rota (AGORA sim pode usar app)
app.post("/analyze", upload.single("cv"), async (req, res) => {

  try {
    console.log("Request chegou");

    if (!req.file) {
      return res.status(400).json({ error: "Sem ficheiro" });
    }

    const filePath = req.file.path;
    const originalName = req.file.originalname;

    console.log("Ficheiro recebido:", originalName);

    // DEFINIR cvText
    const cvText = await extractText(filePath, originalName);

    let result;

    try {
      result = await analyzeWithAI(cvText, req.body.jobDescription);
    } catch {
      result = {
        score: 75,
        keywords: ["JavaScript", "React"],
        suggestions: ["Melhore o resumo"],
        feedback: "Resultado simulado"
      };
    }

    fs.unlinkSync(filePath);

    //  AGORA PODE USAR cvText
    res.json({
      score: result.score,
      keywords: result.keywords,
      suggestions: result.suggestions,
      feedback: result.feedback,
      cvText: cvText
    });

  } catch (error) {
    console.error("ERRO:", error);
    res.status(500).json({ error: "Erro na análise" });
  }
});

/*app.post("/analyze", upload.single("cv"), async (req, res) => {

  try {
    const filePath = req.file.path;
    const originalName = req.file.originalname;
    const job = req.body.jobDescription;

    const cvText = await extractText(filePath, originalName);

    let result;

    try {
      result = await analyzeWithAI(cvText, job);
    } catch (err) {
      console.error("Erro na IA:", err.message);

      result = {
        score: 70,
        keywords: ["JavaScript", "React"],
        suggestions: [
          "Adicione mais detalhes técnicos",
          "Melhore o resumo profissional"
        ],
        feedback: "Não foi possível analisar com IA, resultado simulado."
      };
    }

    fs.unlinkSync(filePath);

    res.json(result);

  } catch (error) {
    console.error("ERRO GERAL:", error);
    res.status(500).json({ error: "Erro na análise" });
  }
});*/


/*app.post("/analyze", upload.single("cv"), async (req, res) => {

  try {
    const filePath = req.file.path;
    const originalName = req.file.originalname;
    const job = req.body.jobDescription;

    const cvText = await extractText(filePath, originalName);

    const result = await analyzeWithAI(cvText, job);

    fs.unlinkSync(filePath);

    res.json(result);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro na análise" });
  }
});*/

// 7. start server
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});