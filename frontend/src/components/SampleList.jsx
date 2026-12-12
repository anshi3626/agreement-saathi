import { SAMPLE_DESCRIPTIONS, STRINGS } from "../lib/strings.js";

const TAGS = {
  "fair-rental": {
    key: "safe",
    tagClass: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200",
    buttonClass: "border border-civic text-civic hover:bg-civic hover:text-paper",
  },
  "trap-pg": {
    key: "risky",
    tagClass: "bg-crimson/10 text-crimson ring-1 ring-crimson/20",
    buttonClass: "bg-crimson text-paper hover:opacity-90",
  },
};

const META = {
  en: "PDF sample",
  hi: "PDF सैंपल",
};

export default function SampleList({ samples, onPick, disabled, language = "en" }) {
  const t = STRINGS[language];

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {samples.map((sample) => {
        const tag = TAGS[sample.id];
        const description = SAMPLE_DESCRIPTIONS[sample.id]?.[language] ?? sample.description;
        return (
          <li
            key={sample.id}
            className="flex flex-col justify-between border border-rule bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-block px-2 py-0.5 text-xs font-medium ${
                    tag?.tagClass ?? "bg-rule text-ink/70"
                  }`}
                >
                  {tag ? t[tag.key] : t.sampleTag}
                </span>
                <span className="text-xs text-ink/60">{META[language]}</span>
              </div>
              <p className="mt-3 font-serif text-lg">{sample.title}</p>
              <p className="mt-1 text-sm text-pretty text-ink/70">{description}</p>
            </div>
            <button
              type="button"
              onClick={() => onPick(sample)}
              disabled={disabled}
              className={`mt-5 w-full px-3 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
                tag?.buttonClass ?? "border border-civic text-civic hover:bg-civic hover:text-paper"
              }`}
            >
              {t.tryThis}
            </button>
          </li>
        );
      })}
    </ul>
  );
}