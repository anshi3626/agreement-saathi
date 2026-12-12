import { useEffect, useState } from "react";

export default function Summary({ analysis, language, simpleMode }) {
  const [speaking, setSpeaking] = useState(false);
  const text = simpleMode ? analysis.summary.simple[language] : analysis.summary[language];
  const isHindi = language === "hi";

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function readAloud() {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = isHindi ? "hi-IN" : "en-IN";
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function stopReading() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  return (
    <section>
      <p className="text-xs uppercase tracking-wide text-ink/60">{analysis.documentType}</p>
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="font-serif text-2xl">{isHindi ? "सारांश" : "Summary"}</h2>
        <button
          type="button"
          onClick={speaking ? stopReading : readAloud}
          className="border border-civic px-3 py-1.5 text-sm text-civic hover:bg-civic hover:text-paper"
        >
          {speaking ? "Stop" : isHindi ? "सुनें" : "Read aloud"}
        </button>
      </div>
      <p className={`mt-4 leading-relaxed ${isHindi ? "text-lg" : ""}`}>{text}</p>
    </section>
  );
}