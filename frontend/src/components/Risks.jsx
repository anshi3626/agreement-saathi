export default function Risks({ risks, language }) {
  if (!risks?.length) return null;
  const isHindi = language === "hi";

  return (
    <section>
      <h2 className="font-serif text-2xl">{isHindi ? "जोखिम भरी शर्तें" : "Risky clauses"}</h2>
      <ul className="mt-4 space-y-4">
        {risks.map((risk, index) => {
          const isHigh = risk.severity === "high";
          const title = isHindi && risk.titleHi ? risk.titleHi : risk.title;
          const pageLabel = isHindi ? `पृष्ठ ${risk.page}` : `Page ${risk.page}`;

          return (
            <li
              key={index}
              className={`border bg-white p-5 ${isHigh ? "border-crimson" : "border-amber"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-lg leading-snug">{title}</h3>
                <span
                  className={`shrink-0 px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-paper ${
                    isHigh ? "bg-crimson" : "bg-amber"
                  }`}
                >
                  {isHigh ? (isHindi ? "उच्च" : "High") : isHindi ? "मध्यम" : "Medium"}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink/80">{risk.plainReason}</p>

              <blockquote className="mt-4 border-l-2 border-rule pl-3">
                <p className="text-sm italic leading-relaxed text-ink/70">"{risk.quote}"</p>
                <footer className="mt-1 text-xs text-ink/60">{pageLabel}</footer>
              </blockquote>
            </li>
          );
        })}
      </ul>
    </section>
  );
}