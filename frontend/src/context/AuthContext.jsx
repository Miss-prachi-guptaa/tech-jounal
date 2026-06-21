import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { loginUser, registerUser, logoutUser, fetchProfile } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Only show the "checking session" state if a token actually exists to verify.
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem("td_token")));
  const [error, setError] = useState(null);

  // On first load, if a token exists, try to restore the session.
  useEffect(() => {
    const token = localStorage.getItem("td_token");
    if (!token) return;

    fetchProfile()
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem("td_token"))
      .finally(() => setLoading(false));
  }, []);

  const register = useCallback(async (formData) => {
    setError(null);
    try {
      const res = await registerUser(formData);
      localStorage.setItem("td_token", res.data.token);
      setUser(res.data.user);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.error || "Registration failed";
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const login = useCallback(async (formData) => {
    setError(null);
    try {
      const res = await loginUser(formData);
      localStorage.setItem("td_token", res.data.token);
      setUser(res.data.user);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.error || "Login failed";
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      // even if the server call fails, clear local state so the UI
      // doesn't leave the user stuck in a "logged in" view
    }
    localStorage.removeItem("td_token");
    setUser(null);
  }, []);

  const updateUserLocally = useCallback((updatedFields) => {
    setUser((prev) => (prev ? { ...prev, ...updatedFields } : prev));
  }, []);

  const value = {
    user,
    loading,
    error,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
    updateUserLocally,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
