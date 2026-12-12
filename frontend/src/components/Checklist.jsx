import { useState } from "react";

export default function Checklist({ items, language }) {
  const [checked, setChecked] = useState({});
  if (!items?.length) return null;
  const isHindi = language === "hi";
  const doneCount = Object.values(checked).filter(Boolean).length;

  function toggle(index) {
    setChecked((current) => ({ ...current, [index]: !current[index] }));
  }

  return (
    <section>
      <div className="flex items-baseline justify-between">
        <h2 className="font-serif text-2xl">
          {isHindi ? "हस्ताक्षर से पहले की सूची" : "Before you sign"}
        </h2>
        <span className="text-sm text-ink/60">
          {doneCount}/{items.length}
        </span>
      </div>

      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {items.map((item, index) => (
          <li key={index} className="py-3">
            <label className="flex cursor-pointer gap-3">
              <input
                type="checkbox"
                checked={!!checked[index]}
                onChange={() => toggle(index)}
                className="mt-1 accent-civic"
              />
              <span>
                <span className={`block ${checked[index] ? "text-ink/50 line-through" : ""}`}>
                  {isHindi && item.itemHi ? item.itemHi : item.item}
                </span>
                <span className="mt-1 block text-sm text-ink/60">
                  {item.reason} ({isHindi ? "पृष्ठ" : "page"} {item.page})
                </span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}