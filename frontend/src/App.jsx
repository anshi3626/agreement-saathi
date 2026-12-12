import { useEffect, useState } from "react";
import Chat from "./components/Chat.jsx";
import Checklist from "./components/Checklist.jsx";
import Controls from "./components/Controls.jsx";
import Disclaimer from "./components/Disclaimer.jsx";
import KeyFacts from "./components/KeyFacts.jsx";
import Risks from "./components/Risks.jsx";
import SampleList from "./components/SampleList.jsx";
import Summary from "./components/Summary.jsx";
import UploadDropzone from "./components/UploadDropzone.jsx";
import { analyzeDocuments, fetchSampleFile, fetchSamples } from "./lib/api.js";

const MAX_FILES = 10;
const ALLOWED_TYPES = ["application/pdf", "image/jpeg", "image/png"];

export default function App() {
  const [samples, setSamples] = useState([]);
  const [files, setFiles] = useState([]);
  const [language, setLanguage] = useState("en");
  const [simpleMode, setSimpleMode] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSamples()
      .then(setSamples)
      .catch(() => setError("Could not reach the server. Is the backend running?"));
  }, []);

  function addFiles(newFiles) {
    const valid = newFiles.filter((file) => file.name && ALLOWED_TYPES.includes(file.type));
    setAnalysis(null);
    setFiles((current) => [...current, ...valid].slice(0, MAX_FILES));
  }

  async function loadSample(sample) {
    setError("");
    try {
      const file = await fetchSampleFile(sample);
      setAnalysis(null);
      setFiles([file]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function analyse() {
    setBusy(true);
    setError("");
    try {
      setAnalysis(await analyzeDocuments(files));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function clearSession() {
    window.speechSynthesis?.cancel();
    setFiles([]);
    setAnalysis(null);
    setError("");
  }

  const hasSomethingToClear = files.length > 0 || analysis !== null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <header className="border-b border-rule pb-6">
        <h1 className="font-serif text-4xl">Agreement Saathi</h1>
        <p className="mt-2 text-ink/70">
          A plain-language reading of your rental or PG agreement.
        </p>
        <div className="mt-5">
          <Controls
            language={language}
            onLanguage={setLanguage}
            simpleMode={simpleMode}
            onSimpleMode={setSimpleMode}
          />
        </div>
        <div className="mt-6">
          <Disclaimer language={language} />
        </div>
      </header>

      <main className="mt-8 space-y-10">
        <section>
          <h2 className="font-serif text-2xl">1. Try a sample</h2>
          <p className="mt-1 text-sm text-ink/60">
            Ek click mein dekho app kaise kaam karta hai.
          </p>
          <div className="mt-4">
            <SampleList samples={samples} onPick={loadSample} disabled={busy} />
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl">2. Or upload your own</h2>
          <div className="mt-4">
            <UploadDropzone onFiles={addFiles} disabled={busy} />
          </div>

          <p className="mt-3 text-xs text-ink/60">
            Documents server par store nahi hote. Ye Google Gemini se process hote hain.
          </p>

          {files.length > 0 && (
            <ul className="mt-4 space-y-1 text-sm">
              {files.map((file, index) => (
                <li key={`${file.name}-${index}`}>
                  {index + 1}. {file.name}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={analyse}
              disabled={busy || files.length === 0}
              className="bg-civic px-5 py-2.5 text-paper disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy ? "Reading document..." : "Analyse document"}
            </button>
            {hasSomethingToClear && (
              <button
                type="button"
                onClick={clearSession}
                disabled={busy}
                className="border border-rule px-5 py-2.5 hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                Delete Document & Clear Session
              </button>
            )}
          </div>

          {files.length === 0 && !busy && (
            <p className="mt-3 text-sm text-ink/60">
              Pehle koi file upload karo, ya upar se sample chuno.
            </p>
          )}
        </section>

        {error && (
          <p role="alert" className="border-l-2 border-crimson pl-3 text-crimson">
            {error}
          </p>
        )}

        {analysis && (
          <>
            <Summary analysis={analysis} language={language} simpleMode={simpleMode} />
            <Risks risks={analysis.risks} language={language} />
            <KeyFacts keyFacts={analysis.keyFacts} language={language} />
            <Checklist items={analysis.checklist} language={language} />
            <Chat files={files} language={language} />
          </>
        )}
      </main>

      <footer className="mt-12 border-t border-rule pt-4 text-center text-xs text-ink/60">
        Built with Claude and Gemini · Informational aid only
      </footer>
    </div>
  );
}