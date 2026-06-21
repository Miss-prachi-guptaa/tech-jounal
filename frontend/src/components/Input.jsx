export default function Input({ label, error, id, as = "input", className = "", ...rest }) {
  const Tag = as; // "input" or "textarea"
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="font-mono text-xs uppercase tracking-wider text-ink-soft">
          {label}
        </label>
      )}
      <Tag
        id={id}
        className={`rounded-sm border bg-paper px-3 py-2 font-sans text-ink placeholder:text-ink-faint focus:outline-none ${
          error ? "border-rust" : "border-rule focus:border-accent"
        } ${className}`}
        {...rest}
      />
      {error && <p className="font-mono text-xs text-rust">{error}</p>}
    </div>
  );
}
