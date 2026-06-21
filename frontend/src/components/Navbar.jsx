import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="border-b border-rule bg-paper">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
        <Link to="/" className="font-display text-lg font-semibold text-ink">
          Tech Diary
        </Link>

        <div className="flex items-center gap-5 font-mono text-sm">
          {isAuthenticated ? (
            <>
              <Link to="/my-posts" className="text-ink-soft hover:text-ink">
                my entries
              </Link>
              <Link to="/posts/new" className="text-ink-soft hover:text-ink">
                write
              </Link>
              <Link to="/profile" className="text-ink-soft hover:text-ink">
                {user?.name?.split(" ")[0] || "profile"}
              </Link>
              <Button variant="ghost" onClick={handleLogout} className="!px-2 !py-1 text-xs">
                log out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-ink-soft hover:text-ink">
                log in
              </Link>
              <Link to="/register">
                <Button className="!px-3 !py-1.5 text-xs">sign up</Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
