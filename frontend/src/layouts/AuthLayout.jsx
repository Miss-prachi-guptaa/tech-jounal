import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-5">
      <Link to="/" className="mb-8 font-display text-2xl font-semibold text-ink">
        Tech Diary
      </Link>
      <div className="w-full max-w-sm">
        <Outlet />
      </div>
    </div>
  );
}
