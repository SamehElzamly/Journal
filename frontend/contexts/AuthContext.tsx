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
  loading: boolean;       // true while the initial /me check is running
  isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;  // re-fetch /me manually if needed
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    isAuthenticated: false,
  });

  // Fetch current user from /api/auth/me
  const fetchMe = useCallback(async () => {
    try {
      const res = await fetch(`${API}/auth/me`, {
        credentials: "include",
        cache: "no-store",
      });

      if (res.ok) {
        const data = await res.json();
        setState({
          user: data.data ?? data.user ?? null,
          loading: false,
          isAuthenticated: true,
        });
      } else {
        // Not authenticated
        setState({ user: null, loading: false, isAuthenticated: false });
      }
    } catch {
      // Network error — treat as unauthenticated but don't crash
      setState({ user: null, loading: false, isAuthenticated: false });
    }
  }, []);

  // Run once on mount
  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  // ── login ──
  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const res = await fetch(`${API}/auth/login`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.ok && data.success) {
          // Immediately update context with user from login response
          // (so we don't need a second /me round-trip)
          setState({
            user: data.data?.user ?? data.user ?? null,
            loading: false,
            isAuthenticated: true,
          });
          return { ok: true };
        }

        return { ok: false, message: data.message ?? "بيانات الدخول غير صحيحة" };
      } catch {
        return { ok: false, message: "تعذّر الاتصال بالخادم" };
      }
    },
    []
  );

  // ── logout ──
  const logout = useCallback(async () => {
    try {
      await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Best-effort — clear local state regardless
    } finally {
      setState({ user: null, loading: false, isAuthenticated: false });
      router.push("/admin/login");
    }
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        refresh: fetchMe,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}