import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const primaryModel = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const fallbackModel = process.env.GEMINI_FALLBACK_MODEL;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing. Add it to backend/.env");
}

const client = new GoogleGenerativeAI(apiKey);

const NVIDIA_URL = "https://integrate.api.nvidia.com/v1/chat/completions";
const nvidiaKey = process.env.NVIDIA_API_KEY;
const nvidiaModel = process.env.NVIDIA_MODEL;

export function toFilePart(file) {
  return {
    inlineData: {
      data: file.buffer.toString("base64"),
      mimeType: file.mimetype,
    },
  };
}

function isBusyError(err) {
  return err?.status === 503 || /503|high demand/i.test(err?.message || "");
}

async function generateWithGemini({ model: modelName, systemPrompt, files, userText, expectJson }) {
  const model = client.getGenerativeModel({
    model: modelName,
    systemInstruction: systemPrompt,
    generationConfig: {
      temperature: 0.2,
      ...(expectJson && { responseMimeType: "application/json" }),
    },
  });

  const parts = [...files.map(toFilePart), { text: userText }];

  const result = await model.generateContent({
    contents: [{ role: "user", parts }],
  });

  return result.response.text();
}

async function generateWithNvidia({ systemPrompt, files, userText, expectJson }) {
  if (!nvidiaKey || !nvidiaModel) {
    throw new Error("NVIDIA fallback is not configured.");
  }
  if (files.some((file) => file.mimetype === "application/pdf")) {
    throw new Error("NVIDIA fallback does not support PDF files.");
  }

  const content = [
    ...files.map((file) => ({
      type: "image_url",
      image_url: {
        url: `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
      },
    })),
    {
      type: "text",
      text: expectJson
        ? `${userText} Respond with only a valid JSON object and nothing else.`
        : userText,
    },
  ];

  const res = await fetch(NVIDIA_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${nvidiaKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: nvidiaModel,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content },
      ],
      temperature: 0.2,
      max_tokens: 8192,
      chat_template_kwargs: { enable_thinking: false },
    }),
  });

  if (!res.ok) {
    const err = new Error(`NVIDIA ${res.status}: ${await res.text()}`);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

export async function generateWithDocument({
  systemPrompt,
  files,
  userText,
  expectJson = false,
}) {
  const args = { systemPrompt, files, userText, expectJson };

  try {
    return await generateWithGemini({ ...args, model: primaryModel });
  } catch (primaryErr) {
    if (!isBusyError(primaryErr)) throw primaryErr;

    if (fallbackModel && fallbackModel !== primaryModel) {
      console.warn("Primary Gemini is busy, trying fallback Gemini model.");
      try {
        return await generateWithGemini({ ...args, model: fallbackModel });
      } catch (fallbackErr) {
        if (!isBusyError(fallbackErr)) throw fallbackErr;
        console.warn("Fallback Gemini model is also busy.");
      }
    }

    console.warn("Trying NVIDIA fallback.");
    try {
      return await generateWithNvidia(args);
    } catch (nvidiaErr) {
      console.error("NVIDIA fallback failed:", nvidiaErr.message);
      throw primaryErr;
    }
  }
}