export default function Spinner({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-faint">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-ink-faint border-t-accent" />
      <span className="font-mono text-xs uppercase tracking-wider">{label}</span>
    </div>
  );
}
