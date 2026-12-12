import { SAMPLE_DESCRIPTIONS, STRINGS } from "../lib/strings.js";

const TAGS = {
  "fair-rental": { key: "safe", className: "bg-civic/10 text-civic" },
  "trap-pg": { key: "risky", className: "bg-crimson/10 text-crimson" },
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
              <span
                className={`inline-block px-2 py-0.5 text-xs font-medium ${
                  tag?.className ?? "bg-rule text-ink/70"
                }`}
              >
                {tag ? t[tag.key] : t.sampleTag}
              </span>
              <p className="mt-3 font-serif text-lg">{sample.title}</p>
              <p className="mt-1 text-sm text-pretty text-ink/70">{description}</p>
            </div>
            <button
              type="button"
              onClick={() => onPick(sample)}
              disabled={disabled}
              className="mt-5 w-full border border-civic px-3 py-2 text-sm text-civic hover:bg-civic hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t.tryThis}
            </button>
          </li>
        );
      })}
    </ul>
  );
}