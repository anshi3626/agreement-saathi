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

          return (
            <li
              key={index}
              className={`border bg-white p-4 ${isHigh ? "border-crimson" : "border-amber"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-lg">{title}</h3>
                <span
                  className={`shrink-0 px-2 py-0.5 text-xs uppercase tracking-wide text-paper ${
                    isHigh ? "bg-crimson" : "bg-amber"
                  }`}
                >
                  {isHigh ? (isHindi ? "उच्च" : "High") : isHindi ? "मध्यम" : "Medium"}
                </span>
              </div>
              <p className="mt-2 text-sm">{risk.plainReason}</p>
              <p className="mt-2 text-sm italic text-ink/60">
                "{risk.quote}" ({isHindi ? "पृष्ठ" : "page"} {risk.page})
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}