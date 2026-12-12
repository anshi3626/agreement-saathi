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
          <h2 className="font-serif text-2xl">1. Your document</h2>
          <div className="mt-4">
            <UploadDropzone onFiles={addFiles} disabled={busy} />
          </div>

          {files.length > 0 && (
            <ul className="mt-4 space-y-1 text-sm">
              {files.map((file, index) => (
                <li key={`${file.name}-${index}`}>
                  {index + 1}. {file.name}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={analyse}
              disabled={busy || files.length === 0}
              className="bg-civic px-5 py-2.5 text-paper disabled:opacity-40"
            >
              {busy ? "Reading document..." : "Analyse document"}
            </button>
            <button
              type="button"
              onClick={clearSession}
              disabled={busy || (files.length === 0 && !analysis)}
              className="border border-rule px-5 py-2.5 hover:border-ink disabled:opacity-40"
            >
              Delete Document & Clear Session
            </button>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl">2. Or try a sample</h2>
          <div className="mt-4">
            <SampleList samples={samples} onPick={loadSample} disabled={busy} />
          </div>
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
    </div>
  );
}