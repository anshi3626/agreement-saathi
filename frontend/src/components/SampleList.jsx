const TAGS = {
  "fair-rental": { label: "Safe", className: "bg-civic/10 text-civic" },
  "trap-pg": { label: "Risky clauses", className: "bg-crimson/10 text-crimson" },
};

export default function SampleList({ samples, onPick, disabled }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {samples.map((sample) => {
        const tag = TAGS[sample.id] ?? { label: "Sample", className: "bg-rule text-ink/70" };
        return (
          <li
            key={sample.id}
            className="flex flex-col justify-between border border-rule bg-white p-5"
          >
            <div>
              <span
                className={`inline-block px-2 py-0.5 text-xs font-medium ${tag.className}`}
              >
                {tag.label}
              </span>
              <p className="mt-3 font-serif text-lg">{sample.title}</p>
              <p className="mt-1 text-sm text-ink/70">{sample.description}</p>
            </div>
            <button
              type="button"
              onClick={() => onPick(sample)}
              disabled={disabled}
              className="mt-5 w-full border border-civic px-3 py-2 text-sm text-civic hover:bg-civic hover:text-paper disabled:cursor-not-allowed disabled:opacity-40"
            >
              Try this
            </button>
          </li>
        );
      })}
    </ul>
  );
}