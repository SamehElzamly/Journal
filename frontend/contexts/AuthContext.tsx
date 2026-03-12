"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";

interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  exp: number;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
  token: string | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = "nabdnews_token";
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

// decode JWT
function decodeToken(token: string): AuthUser | null {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

function isExpired(token: string) {
  const decoded = decodeToken(token);
  if (!decoded) return true;
  return Date.now() / 1000 > decoded.exp;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore session
  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY);

    if (!stored || isExpired(stored)) {
      localStorage.removeItem(TOKEN_KEY);
      setLoading(false);
      return;
    }

    const decoded = decodeToken(stored);
    setToken(stored);
    setUser(decoded);
    setLoading(false);

    // Auto logout when token expires
    const timeout = decoded!.exp * 1000 - Date.now();
    setTimeout(() => logout(), timeout);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return { ok: false, message: data.message };
      }

      const jwt = data.token ?? data.data?.token;
      const decoded = decodeToken(jwt);

      if (!jwt || !decoded) {
        return { ok: false, message: "توكن غير صالح" };
      }

      localStorage.setItem(TOKEN_KEY, jwt);
      setToken(jwt);
      setUser(decoded);

      return { ok: true };
    } catch {
      return { ok: false, message: "تعذر الاتصال بالخادم" };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    router.replace("/admin/login");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
        token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}