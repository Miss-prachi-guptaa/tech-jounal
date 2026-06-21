import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-3xl px-5 py-10 font-mono text-xs text-ink-faint">
        Tech Diary — a journal for what you're learning.
      </footer>
    </div>
  );
}
