const SIMPLE_LABEL = {
  en: "Simple mode (short sentences)",
  hi: "सरल मोड (छोटे वाक्य)",
};

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
];

export default function Controls({ language, onLanguage, simpleMode, onSimpleMode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <div role="group" aria-label="Language" className="inline-flex border border-rule bg-white p-0.5">
        {LANGUAGES.map(({ code, label }) => (
          <button
            key={code}
            type="button"
            aria-pressed={language === code}
            onClick={() => onLanguage(code)}
            className={`px-4 py-1.5 text-sm transition ${
              language === code ? "bg-civic text-paper" : "text-ink/70 hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <label className="inline-flex cursor-pointer items-center gap-3 text-sm text-ink/80">
        <button
          type="button"
          role="switch"
          aria-checked={simpleMode}
          onClick={() => onSimpleMode(!simpleMode)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition ${
            simpleMode ? "bg-civic" : "bg-rule"
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
              simpleMode ? "left-[22px]" : "left-0.5"
            }`}
          />
        </button>
        <span>{SIMPLE_LABEL[language]}</span>
      </label>
    </div>
  );
}