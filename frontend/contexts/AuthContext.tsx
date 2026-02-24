"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AuthUser {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
  token: string | null;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const TOKEN_KEY = "nabdnews_token";

function saveToken(token: string) {
  if (typeof window !== "undefined") localStorage.setItem(TOKEN_KEY, token);
}

function loadToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

function removeToken() {
  if (typeof window !== "undefined") localStorage.removeItem(TOKEN_KEY);
}

// Decode JWT payload without a library
function decodeToken(token: string): (AuthUser & { exp: number }) | null {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload));
    return decoded;
  } catch {
    return null;
  }
}

function isTokenExpired(token: string): boolean {
  const decoded = decodeToken(token);
  if (!decoded) return true;
  // exp is in seconds
  return Date.now() / 1000 > decoded.exp;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    isAuthenticated: false,
  });

  // Restore session from localStorage on mount
  useEffect(() => {
    const stored = loadToken();

    if (!stored || isTokenExpired(stored)) {
      // No token or expired
      removeToken();
      setState({ user: null, loading: false, isAuthenticated: false });
      return;
    }

    // Valid token — decode user from it (no extra network call needed)
    const decoded = decodeToken(stored);
    if (!decoded) {
      removeToken();
      setState({ user: null, loading: false, isAuthenticated: false });
      return;
    }

    setToken(stored);
    setState({
      user: {
        _id: decoded._id ?? "",
        name: (decoded as any).name ?? "",
        email: (decoded as any).email ?? "",
        role: (decoded as any).role,
      },
      loading: false,
      isAuthenticated: true,
    });
  }, []);

  // ── login ──
  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Server returned 4xx/5xx
        return { ok: false, message: data.message ?? "بيانات الدخول غير صحيحة" };
      }

      // Backend returns { success, data: { user, token } }
      const jwt: string = data.data?.token ?? data.token;
      const user: AuthUser = data.data?.user ?? data.user;

      if (!jwt || !user) {
        return { ok: false, message: "استجابة غير متوقعة من الخادم" };
      }

      saveToken(jwt);
      setToken(jwt);
      setState({ user, loading: false, isAuthenticated: true });

      return { ok: true,...data };
    } catch {
      return { ok: false, message: "تعذّر الاتصال بالخادم" };
    }
  }, []);

  // ── logout ──
  const logout = useCallback(() => {
    removeToken();
    setToken(null);
    setState({ user: null, loading: false, isAuthenticated: false });
    router.push("/admin/login");
  }, [router]);

  return (
    <AuthContext.Provider value={{ ...state, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}