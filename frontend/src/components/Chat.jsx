import { useState } from "react";
import { askQuestion } from "../lib/api.js";

function renderAnswer(text) {
  return text
    .split("\n")
    .filter((line) => line.trim())
    .map((line, index) =>
      line.startsWith(">") ? (
        <blockquote key={index} className="mt-2 border-l-2 border-civic pl-3 italic text-ink/80">
          {line.replace(/^>\s*/, "")}
        </blockquote>
      ) : (
        <p key={index} className="mt-2">
          {line}
        </p>
      )
    );
}

export default function Chat({ files, language }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isHindi = language === "hi";

  async function submit(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text || busy) return;

    setBusy(true);
    setError("");
    try {
      const { answer } = await askQuestion(files, text);
      setMessages((current) => [...current, { question: text, answer }]);
      setQuestion("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2 className="font-serif text-2xl">
        {isHindi ? "दस्तावेज़ से सवाल पूछें" : "Ask about this document"}
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        {isHindi
          ? "जवाब सिर्फ आपके दस्तावेज़ से होंगे, साथ में उसका उद्धरण।"
          : "Answers come only from your document, with a quote from it."}
      </p>

      <form onSubmit={submit} className="mt-4 flex gap-2">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={500}
          placeholder={isHindi ? "जैसे: किराया कब देना है?" : "e.g. When is the rent due?"}
          className="min-w-0 flex-1 border border-rule bg-white px-3 py-2 outline-none focus:border-civic"
        />
        <button
          type="submit"
          disabled={busy || !question.trim()}
          className="bg-civic px-4 py-2 text-paper disabled:opacity-40"
        >
          {busy ? "..." : isHindi ? "पूछें" : "Ask"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-sm text-crimson">
          {error}
        </p>
      )}

      <div className="mt-6 space-y-6">
        {messages.map((message, index) => (
          <div key={index} className="border-t border-rule pt-4">
            <p className="font-medium">{message.question}</p>
            <div className="text-sm">{renderAnswer(message.answer)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}