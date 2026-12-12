const TEXT = {
  en: "This is an informational aid, not legal, financial or medical advice. Before you sign, consult a local property lawyer, especially for the deposit, lock-in and termination clauses.",
  hi: "यह केवल जानकारी के लिए है, कानूनी, वित्तीय या चिकित्सीय सलाह नहीं है। साइन करने से पहले किसी स्थानीय प्रॉपर्टी वकील से सलाह लें, खासकर डिपॉज़िट, लॉक-इन और समाप्ति की शर्तों के लिए।",
};

export default function Disclaimer({ language = "en" }) {
  return (
    <p className="border-l-2 border-civic/40 pl-3 text-xs leading-relaxed text-ink/70">
      {TEXT[language]}
    </p>
  );
}