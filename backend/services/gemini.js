import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing. Add it to backend/.env");
}

const client = new GoogleGenerativeAI(apiKey);

export function toFilePart(file) {
  return {
    inlineData: {
      data: file.buffer.toString("base64"),
      mimeType: file.mimetype,
    },
  };
}

export async function generateWithDocument({
  systemPrompt,
  files,
  userText,
  expectJson = false,
}) {
  const model = client.getGenerativeModel({
    model: modelName,
    systemInstruction: systemPrompt,
    generationConfig: {
      temperature: 0.2,
      ...(expectJson && { responseMimeType: "application/json" }),
    },
  });

  const parts = [
    ...files.map(toFilePart),
    { text: userText },
  ];

  const result = await model.generateContent({
    contents: [{ role: "user", parts }],
  });

  return result.response.text();
}