"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth, AuthUser } from "@/contexts/AuthContext";

// ─── Props ────────────────────────────────────────────────────────────────────

interface ProtectedRouteProps {
  children: React.ReactNode;
  /**
   * Roles that are allowed to access this route.
   * Leave undefined to allow any authenticated user.
   * Example: allowedRoles={["admin"]}
   */
  allowedRoles?: AuthUser["role"][];
  /** Where to send unauthenticated users. Defaults to /admin/login */
  redirectTo?: string;
  /** Custom component to render while auth state is loading */
  loadingComponent?: React.ReactNode;
}

// ─── Loading screen ───────────────────────────────────────────────────────────

function DefaultLoader() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&display=swap');

        .pr-loader {
          min-height: 100vh;
          background: #070d1a;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 24px;
          font-family: 'Cairo', sans-serif;
          direction: rtl;
        }

        .pr-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          animation: pr-fade-in 0.4s ease;
        }
        .pr-logo-icon {
          width: 44px; height: 44px;
          background: #f59e0b;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; font-weight: 900; color: #0b1120;
          box-shadow: 0 4px 24px rgba(245,158,11,0.3);
        }
        .pr-logo-text {
          font-size: 22px; font-weight: 900; color: #f1f5f9;
        }
        .pr-logo-text span { color: #f59e0b; }

        .pr-spinner-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          animation: pr-fade-in 0.4s ease 0.15s both;
        }
        .pr-spinner {
          width: 36px; height: 36px;
          border: 3px solid rgba(245,158,11,0.15);
          border-top-color: #f59e0b;
          border-radius: 50%;
          animation: pr-spin 0.8s linear infinite;
        }
        .pr-spinner-text {
          font-size: 13px;
          color: #475569;
          font-weight: 600;
        }

        .pr-dots {
          display: flex; gap: 6px;
          animation: pr-fade-in 0.4s ease 0.25s both;
        }
        .pr-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(245,158,11,0.3);
        }
        .pr-dot:nth-child(1) { animation: pr-pulse 1.2s ease-in-out 0s infinite; }
        .pr-dot:nth-child(2) { animation: pr-pulse 1.2s ease-in-out 0.2s infinite; }
        .pr-dot:nth-child(3) { animation: pr-pulse 1.2s ease-in-out 0.4s infinite; }

        @keyframes pr-spin    { to { transform: rotate(360deg); } }
        @keyframes pr-fade-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes pr-pulse   { 0%, 100% { background: rgba(245,158,11,0.2); transform: scale(1); } 50% { background: #f59e0b; transform: scale(1.4); } }
      `}</style>

      <div className="pr-loader" role="status" aria-label="جارٍ التحقق من الهوية">
        <div className="pr-logo">
          <div className="pr-logo-icon">ن</div>
          <span className="pr-logo-text">نبض <span>نيوز</span></span>
        </div>
        <div className="pr-spinner-wrap">
          <div className="pr-spinner" />
          <span className="pr-spinner-text">جارٍ التحقق من الصلاحيات...</span>
        </div>
        <div className="pr-dots">
          <div className="pr-dot" />
          <div className="pr-dot" />
          <div className="pr-dot" />
        </div>
      </div>
    </>
  );
}

// ─── Unauthorized screen ──────────────────────────────────────────────────────

function UnauthorizedScreen({ onBack }: { onBack: () => void }) {
  return (
    <>
      <style>{`
        .pr-unauth {
          min-height: 100vh;
          background: #070d1a;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          font-family: 'Cairo', sans-serif;
          direction: rtl;
          text-align: center;
          padding: 32px;
        }
        .pr-unauth-icon { font-size: 56px; margin-bottom: 8px; }
        .pr-unauth h2 { font-size: 22px; font-weight: 800; color: #f1f5f9; margin-bottom: 4px; }
        .pr-unauth p  { font-size: 14px; color: #475569; max-width: 320px; line-height: 1.6; }
        .pr-unauth-btn {
          margin-top: 8px;
          padding: 11px 28px;
          background: #f59e0b; color: #0b1120;
          border: none; border-radius: 10px;
          font-family: 'Cairo', sans-serif;
          font-size: 14px; font-weight: 700;
          cursor: pointer; transition: background 0.2s;
        }
        .pr-unauth-btn:hover { background: #fbbf24; }
      `}</style>
      <div className="pr-unauth">
        <div className="pr-unauth-icon">🚫</div>
        <h2>غير مصرح لك بالدخول</h2>
        <p>ليس لديك الصلاحية اللازمة للوصول إلى هذه الصفحة</p>
        <button className="pr-unauth-btn" onClick={onBack}>
          العودة للوحة التحكم
        </button>
      </div>
    </>
  );
}

// ─── ProtectedRoute ───────────────────────────────────────────────────────────

export default function ProtectedRoute({
  children,
  allowedRoles,
  redirectTo = "/admin/login",
  loadingComponent,
}: ProtectedRouteProps) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Wait until auth state has resolved
    if (loading) return;

    // Not logged in → go to login with return URL
    if (!isAuthenticated) {
      const url = new URL(redirectTo, window.location.origin);
      url.searchParams.set("from", pathname);
      router.replace(url.pathname + url.search);
    }
  }, [loading, isAuthenticated, router, pathname, redirectTo]);

  // ── Still loading auth state ──
  if (loading) {
    return <>{loadingComponent ?? <DefaultLoader />}</>;
  }

  // ── Not authenticated → blank while redirecting ──
  if (!isAuthenticated) {
    return null;
  }

  // ── Role check ──
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <UnauthorizedScreen onBack={() => router.push("/admin")} />;
  }

  // ── Authenticated & authorized ──
  return <>{children}</>;
}