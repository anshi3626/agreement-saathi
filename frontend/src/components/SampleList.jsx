export default function SampleList({ samples, onPick, disabled }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {samples.map((sample) => (
        <li key={sample.id} className="flex items-start justify-between gap-4 py-4">
          <div>
            <p className="font-serif text-lg">{sample.title}</p>
            <p className="text-sm text-ink/70">{sample.description}</p>
          </div>
          <button
            type="button"
            onClick={() => onPick(sample)}
            disabled={disabled}
            className="shrink-0 border border-civic px-3 py-1.5 text-sm text-civic hover:bg-civic hover:text-paper disabled:opacity-40"
          >
            Try this
          </button>
        </li>
      ))}
    </ul>
  );
}