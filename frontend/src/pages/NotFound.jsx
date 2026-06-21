import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <p className="font-mono text-sm text-ink-faint">404</p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-ink">Page not found</h1>
      <Link to="/" className="mt-4 inline-block font-mono text-sm text-accent hover:underline">
        ← back to entries
      </Link>
    </div>
  );
}
