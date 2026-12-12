const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
];

export default function Controls({ language, onLanguage, simpleMode, onSimpleMode }) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      <div className="inline-flex border border-rule">
        {languages.map(({ code, label }) => (
          <button
            key={code}
            type="button"
            onClick={() => onLanguage(code)}
            className={`px-3 py-1.5 ${
              language === code ? "bg-civic text-paper" : "hover:bg-rule/50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <label className="inline-flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={simpleMode}
          onChange={(event) => onSimpleMode(event.target.checked)}
          className="accent-civic"
        />
        Simple mode (short sentences)
      </label>
    </div>
  );
}