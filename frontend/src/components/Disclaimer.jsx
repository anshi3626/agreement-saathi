const text = {
  en: "This is an informational aid, not legal, financial or medical advice. Before you sign, consult a local property lawyer, especially for the deposit, lock-in and termination clauses.",
  hi: "यह केवल जानकारी के लिए है, कानूनी, वित्तीय या चिकित्सा सलाह नहीं। हस्ताक्षर करने से पहले, खासकर जमा, लॉक-इन और समाप्ति की शर्तों के लिए, स्थानीय प्रॉपर्टी वकील से सलाह लें।",
};

export default function Disclaimer({ language }) {
  return (
    <p className="border-l-2 border-civic bg-white px-4 py-3 text-sm text-ink/80">
      {text[language]}
    </p>
  );
}