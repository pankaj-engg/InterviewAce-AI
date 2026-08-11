const axios = require("axios");
const https = require("https");

const httpsAgent = new https.Agent({
  keepAlive: true,
});

async function callGeminiWithRetry(payload, retries = 3, delay = 1000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        payload,
        {
          httpsAgent,
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 30000,
        }
      );

      return response;

    } catch (err) {
      const status = err.response?.status;

      console.error("Gemini Error:", err.response?.data || err.message);

      if ((status === 429 || status === 503) && attempt < retries) {
        console.log(`Retry ${attempt}/${retries}`);
        await new Promise(resolve => setTimeout(resolve, delay * attempt));
        continue;
      }

      throw err;
    }
  }
}

async function generateQuestions(role, difficulty) {
  const prompt = `
You are an expert technical interviewer.

Generate 5 interview questions for:
Role: ${role}
Difficulty: ${difficulty}

Return ONLY valid JSON:
{
  "questions": ["Q1", "Q2", "Q3", "Q4", "Q5"]
}
`;

  const response = await callGeminiWithRetry({
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ]
  });

  const text = response.data.candidates[0].content.parts[0].text;
  const cleaned = text.replace(/```json|```/g, "").trim();

  return JSON.parse(cleaned);
}

async function evaluateAnswers(role, questions, answers) {
  const prompt = `
You are a senior technical interviewer.

Role: ${role}

Interview Questions:
${questions.map((q, i) => `${i + 1}. ${q}`).join("\n")}

Candidate Answers:
${answers.map((a, i) => `${i + 1}. ${a}`).join("\n")}

Evaluate the candidate fairly.

Return ONLY valid JSON in this format:

{
  "score": 85,
  "feedback": "Overall feedback in 3-5 sentences.",
  "strengths": [
    "Strength 1",
    "Strength 2"
  ],
  "improvements": [
    "Improvement 1",
    "Improvement 2"
  ]
}
`;

  const response = await callGeminiWithRetry({
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ]
  });

  const text = response.data.candidates[0].content.parts[0].text;
  const cleaned = text.replace(/```json|```/g, "").trim();

  return JSON.parse(cleaned);
}

module.exports = {
  generateQuestions,
  evaluateAnswers,
};