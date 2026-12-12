const sections = [
  { key: "dates", title: "Dates and deadlines" },
  { key: "amounts", title: "Amounts" },
  { key: "tenantObligations", title: "Your obligations" },
  { key: "consequences", title: "Consequences" },
];

const hindi = {
  "Key facts": "मुख्य तथ्य",
  "Dates and deadlines": "तारीखें और समय-सीमा",
  Amounts: "राशियाँ",
  "Your obligations": "आपकी ज़िम्मेदारियाँ",
  Consequences: "परिणाम",
  "Agreement Date": "समझौते की तारीख",
  "Commencement Date": "शुरू होने की तारीख",
  "End Date": "समाप्ति की तारीख",
  "Rent Due Date": "किराया देय तिथि",
  "Notice Period": "नोटिस अवधि",
  "Rent Escalation": "किराया वृद्धि",
  "Monthly Licence Fee": "मासिक लाइसेंस शुल्क",
  "Monthly Rent": "मासिक किराया",
  "Security Deposit": "सुरक्षा जमा",
  "Maintenance Charges": "रखरखाव शुल्क",
  "Add deadlines to calendar (.ics)": "कैलेंडर में समय-सीमा जोड़ें (.ics)",
  Page: "पृष्ठ",
};

function t(text, language) {
  return language === "hi" ? hindi[text] ?? text : text;
}

function icsDay(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}${month}${day}`;
}

function buildIcs(dates) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const events = dates.map((item, index) => {
    const start = new Date(item.value);
    const nextDay = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    return [
      "BEGIN:VEVENT",
      `UID:rent-clarity-${index}-${icsDay(start)}@rent-clarity`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDay(start)}`,
      `DTEND;VALUE=DATE:${icsDay(nextDay)}`,
      `SUMMARY:${item.label}`,
      `DESCRIPTION:${item.quote.replace(/[,;\n]/g, " ")}`,
      "END:VEVENT",
    ].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rent Clarity//EN", ...events, "END:VCALENDAR"].join("\r\n");
}

function downloadIcs(dates) {
  const blob = new Blob([buildIcs(dates)], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "rent-clarity-deadlines.ics";
  link.click();
  URL.revokeObjectURL(url);
}

export default function KeyFacts({ keyFacts, language }) {
  const calendarDates = keyFacts.dates.filter((item) => !Number.isNaN(new Date(item.value).getTime()));

  return (
    <section className="space-y-10">
      <h2 className="font-serif text-2xl">{t("Key facts", language)}</h2>

      {sections.map(({ key, title }) => {
        const items = keyFacts[key];
        if (!items?.length) return null;

        return (
          <div key={key}>
            <h3 className="border-b border-rule pb-2 font-serif text-lg">{t(title, language)}</h3>
            <ul className="mt-4 space-y-5 text-sm">
              {items.map((item, index) => (
                <li key={index}>
                  {item.label ? (
                    <p className="leading-relaxed">
                      <span className="font-medium">{t(item.label, language)}:</span> {item.value}
                    </p>
                  ) : (
                    <p className="leading-relaxed">{item.text}</p>
                  )}
                  <blockquote className="mt-2 border-l-2 border-rule pl-3">
                    <p className="italic leading-relaxed text-ink/70">"{item.quote}"</p>
                    <footer className="mt-1 text-xs text-ink/60">
                      {t("Page", language)} {item.page}
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>

            {key === "dates" && calendarDates.length > 0 && (
              <button
                type="button"
                onClick={() => downloadIcs(calendarDates)}
                className="mt-5 border border-civic px-3 py-1.5 text-sm text-civic hover:bg-civic hover:text-paper"
              >
                {t("Add deadlines to calendar (.ics)", language)}
              </button>
            )}
          </div>
        );
      })}
    </section>
  );
}