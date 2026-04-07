async function analyzeWithAI(cvText, jobDescription) {

  // SIMULAÇÃO (modo dev)
  return {
    score: Math.floor(Math.random() * 40) + 60,
    keywords: ["JavaScript", "React", "Node.js"],
    suggestions: [
      "Adicione mais resultados mensuráveis",
      "Inclua tecnologias específicas",
      "Melhore o resumo profissional"
    ],
    feedback: "Seu CV está razoavelmente alinhado com a vaga."
  };
}

module.exports = { analyzeWithAI };


//Tem que pagar pra usar o OpenAI, depois é só usar este código abaixo.

/*const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function analyzeWithAI(cvText, jobDescription) {

  const prompt = `
Você é um especialista em recrutamento.

Compare o currículo com a vaga e retorne em JSON:

{
  "score": number (0-100),
  "keywords": [],
  "suggestions": [],
  "feedback": ""
}

Currículo:
${cvText}

Vaga:
${jobDescription}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "user", content: prompt }
    ],
    temperature: 0.3
  });

  const text = response.choices[0].message.content;

  return JSON.parse(text);
}

module.exports = { analyzeWithAI };*/