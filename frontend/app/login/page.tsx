// app/admin/login/page.tsx  — add this at the TOP of your existing login page
// This snippet replaces the handleSubmit logic to use AuthContext

// ─── Add these imports to your login page ────────────────────────────────────
// import { useAuth } from "@/context/AuthContext";
// import { useSearchParams } from "next/navigation";

// ─── Replace the existing handleSubmit with this ─────────────────────────────
/*
  const { login, isAuthenticated, loading } = useAuth();
  const searchParams = useSearchParams();

  // If already logged in, redirect immediately
  useEffect(() => {
    if (!loading && isAuthenticated) {
      const from = searchParams.get("from") ?? "/admin";
      router.replace(from);
    }
  }, [loading, isAuthenticated, router, searchParams]);

  const handleSubmit = async () => {
    if (!form.email.trim() || !form.password.trim()) {
      setError("يرجى ملء جميع الحقول");
      return;
    }
    setError("");
    setLoading(true);

    const result = await login(form.email, form.password);

    if (result.ok) {
      const from = searchParams.get("from") ?? "/admin";
      router.push(from);
    } else {
      setError(result.message ?? "بيانات الدخول غير صحيحة");
    }
    setLoading(false);
  };
*/

// ─── FULL standalone login page with AuthContext wired in ─────────────────────
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated, loading: authLoading } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Already logged in → redirect
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      const from = searchParams.get("from") ?? "/admin";
      router.replace(from);
    }
  }, [authLoading, isAuthenticated, router, searchParams]);

  const handleSubmit = async () => {
    if (!form.email.trim() || !form.password.trim()) {
      setError("يرجى ملء جميع الحقول");
      return;
    }
    setError("");
    setSubmitting(true);

    const result = await login(form.email, form.password);

    if (result.ok) {
      const from = searchParams.get("from") ?? "/admin";
      router.push(from);
    } else {
      setError(result.message ?? "بيانات الدخول غير صحيحة");
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  // Show auth loading spinner while checking session on initial load
  if (authLoading) {
    return (
      <div style={{
        minHeight: "100vh", background: "#070d1a",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{
          width: 36, height: 36,
          border: "3px solid rgba(245,158,11,0.15)",
          borderTopColor: "#f59e0b",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin     { to { transform: rotate(360deg); } }
        @keyframes shakeIn  { 0%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} 100%{transform:translateX(0)} }
        @keyframes float1   { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,30px) scale(1.1)} }
        @keyframes float2   { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-15px,-25px) scale(1.05)} }

        .login-root {
          min-height:100vh; background:#070d1a; font-family:'Cairo',sans-serif;
          direction:rtl; display:grid; grid-template-columns:1fr 1fr; overflow:hidden;
        }
        .login-brand {
          position:relative; background:#0b1120;
          display:flex; flex-direction:column; justify-content:center; align-items:center;
          padding:60px 48px; overflow:hidden;
        }
        .login-brand::before {
          content:''; position:absolute; inset:0;
          background-image: radial-gradient(circle at 20% 20%,rgba(245,158,11,0.08) 0%,transparent 50%), radial-gradient(circle at 80% 80%,rgba(59,130,246,0.06) 0%,transparent 50%);
        }
        .brand-grid {
          position:absolute; inset:0;
          background-image: linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px), linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px);
          background-size:48px 48px;
          mask-image:radial-gradient(ellipse 80% 80% at 50% 50%,black 30%,transparent 100%);
        }
        .orb { position:absolute; border-radius:50%; filter:blur(60px); pointer-events:none; }
        .orb-1 { width:300px;height:300px;background:rgba(245,158,11,0.12);top:-80px;right:-80px;animation:float1 8s ease-in-out infinite; }
        .orb-2 { width:200px;height:200px;background:rgba(59,130,246,0.08);bottom:-60px;left:-60px;animation:float2 10s ease-in-out infinite; }
        .brand-content { position:relative;z-index:1;text-align:center;max-width:380px; }
        .brand-logo { display:inline-flex;align-items:center;gap:12px;margin-bottom:48px;text-decoration:none; }
        .brand-logo-icon { width:52px;height:52px;background:#f59e0b;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:#0b1120;box-shadow:0 8px 32px rgba(245,158,11,0.35); }
        .brand-logo-text { font-size:28px;font-weight:900;color:#f1f5f9; }
        .brand-logo-text span { color:#f59e0b; }
        .brand-headline { font-size:32px;font-weight:900;color:#f1f5f9;line-height:1.3;margin-bottom:16px; }
        .brand-headline span { color:#f59e0b;position:relative; }
        .brand-headline span::after { content:'';position:absolute;bottom:-2px;right:0;left:0;height:2px;background:#f59e0b;border-radius:1px; }
        .brand-sub { font-size:15px;color:#475569;line-height:1.7;margin-bottom:48px; }
        .brand-stats { display:flex;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:16px;overflow:hidden; }
        .brand-stat { flex:1;padding:18px 12px;text-align:center;border-left:1px solid rgba(255,255,255,0.06); }
        .brand-stat:last-child { border-left:none; }
        .brand-stat-value { font-size:22px;font-weight:900;color:#f59e0b;margin-bottom:3px; }
        .brand-stat-label { font-size:11.5px;color:#475569;font-weight:600; }
        .brand-note { margin-top:28px;padding:16px 20px;background:rgba(245,158,11,0.06);border:1px solid rgba(245,158,11,0.15);border-radius:12px;display:flex;align-items:flex-start;gap:12px;text-align:right; }
        .brand-note-icon { font-size:20px;flex-shrink:0;margin-top:2px; }
        .brand-note-text { font-size:13px;color:#64748b;line-height:1.6; }
        .brand-note-text strong { color:#94a3b8;display:block;margin-bottom:2px; }

        .login-form-wrap {
          display:flex;flex-direction:column;justify-content:center;align-items:center;
          padding:60px 48px;position:relative;
          opacity:${mounted ? 1 : 0};
          transform:translateY(${mounted ? "0" : "24px"});
          transition:opacity 0.5s ease 0.1s,transform 0.5s ease 0.1s;
        }
        .login-form-inner { width:100%;max-width:400px; }
        .form-header { margin-bottom:36px; }
        .form-eyebrow { display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#f59e0b;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px;background:rgba(245,158,11,0.1);padding:4px 12px;border-radius:20px;border:1px solid rgba(245,158,11,0.2); }
        .form-title { font-size:28px;font-weight:900;color:#f1f5f9;margin-bottom:6px; }
        .form-subtitle { font-size:14px;color:#475569; }
        .field { margin-bottom:20px; }
        .field-label { display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;color:#64748b;margin-bottom:8px; }
        .field-label a { font-size:12px;color:#f59e0b;text-decoration:none;font-weight:600; }
        .field-label a:hover { color:#fbbf24; }
        .field-input-wrap { position:relative; }
        .field-input-icon { position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:16px;pointer-events:none;color:#334155; }
        .field-input {
          width:100%;background:#0d1526;border:1.5px solid rgba(255,255,255,0.08);border-radius:12px;
          padding:13px 44px 13px 14px;color:#f1f5f9;font-family:'Cairo',sans-serif;font-size:14px;
          outline:none;transition:border-color 0.2s,box-shadow 0.2s;direction:rtl;
        }
        .field-input:focus { border-color:#f59e0b;box-shadow:0 0 0 3px rgba(245,158,11,0.1); }
        .field-input::placeholder { color:#334155; }
        .field-input.err { border-color:#ef4444; }
        .field-input.err:focus { box-shadow:0 0 0 3px rgba(239,68,68,0.1); }
        .pw-toggle { position:absolute;left:14px;top:50%;transform:translateY(-50%);background:none;border:none;color:#475569;cursor:pointer;font-size:16px;padding:2px;line-height:1;transition:color 0.2s; }
        .pw-toggle:hover { color:#94a3b8; }
        .error-msg { display:flex;align-items:center;gap:8px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);border-radius:10px;padding:12px 14px;font-size:13px;color:#fca5a5;margin-bottom:20px;animation:shakeIn 0.4s ease; }
        .submit-btn { width:100%;background:#f59e0b;color:#0b1120;border:none;padding:14px;border-radius:12px;font-family:'Cairo',sans-serif;font-size:15px;font-weight:800;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;justify-content:center;gap:8px;position:relative;overflow:hidden;margin-bottom:24px; }
        .submit-btn:hover:not(:disabled) { background:#fbbf24;transform:translateY(-1px);box-shadow:0 8px 32px rgba(245,158,11,0.4); }
        .submit-btn:disabled { opacity:0.6;cursor:not-allowed; }
        .spinner { width:18px;height:18px;border:2.5px solid rgba(11,17,32,0.3);border-top-color:#0b1120;border-radius:50%;animation:spin 0.7s linear infinite;flex-shrink:0; }
        .divider { display:flex;align-items:center;gap:12px;margin-bottom:20px;color:#334155;font-size:12px; }
        .divider::before,.divider::after { content:'';flex:1;height:1px;background:rgba(255,255,255,0.06); }
        .back-link { display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;color:#475569;text-decoration:none;transition:all 0.2s;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.06); }
        .back-link:hover { color:#94a3b8;background:rgba(255,255,255,0.03);border-color:rgba(255,255,255,0.1); }
        .form-footer { position:absolute;bottom:24px;left:50%;transform:translateX(-50%);font-size:11.5px;color:#1e293b;white-space:nowrap; }

        @media (max-width: 860px) { .login-root { grid-template-columns: 1fr; } .login-brand { display: none; } .login-form-wrap { padding: 40px 24px; } }
      `}</style>

      <div className="login-root">
        {/* Branding */}
        <div className="login-brand">
          <div className="brand-grid" />
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="brand-content">
            <Link href="/" className="brand-logo">
              <div className="brand-logo-icon">ن</div>
              <span className="brand-logo-text">نبض <span>نيوز</span></span>
            </Link>
            <h1 className="brand-headline">لوحة تحكم<br /><span>احترافية</span> لإدارة<br />محتواك</h1>
            <p className="brand-sub">أنشئ المقالات، تحكم في الثيمات،<br />وراقب أداء موقعك من مكان واحد</p>
            <div className="brand-stats">
              {[["∞","مقالات"],["24/7","متاح"],["🔒","آمن"]].map(([v,l])=>(
                <div key={l} className="brand-stat">
                  <div className="brand-stat-value">{v}</div>
                  <div className="brand-stat-label">{l}</div>
                </div>
              ))}
            </div>
            <div className="brand-note">
              <div className="brand-note-icon">🛡️</div>
              <div className="brand-note-text">
                <strong>دخول آمن ومشفّر</strong>
                جميع البيانات محمية بتشفير SSL. لا تشارك كلمة مرورك مع أي شخص.
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="login-form-wrap">
          <div className="login-form-inner">
            <div className="form-header">
              <div className="form-eyebrow">🔐 منطقة محمية</div>
              <h2 className="form-title">أهلاً بعودتك</h2>
              <p className="form-subtitle">سجّل دخولك للوصول إلى لوحة التحكم</p>
            </div>

            {error && (
              <div className="error-msg" role="alert">
                <span>⚠️</span>{error}
              </div>
            )}

            <div className="field">
              <label className="field-label"><span>البريد الإلكتروني</span></label>
              <div className="field-input-wrap">
                <input
                  className={`field-input${error ? " err" : ""}`}
                  type="email" placeholder="example@news.com"
                  value={form.email}
                  onChange={e => { setForm({...form,email:e.target.value}); setError(""); }}
                  onKeyDown={handleKeyDown}
                  autoComplete="email" dir="ltr" style={{direction:"ltr",textAlign:"right"}}
                />
                <span className="field-input-icon">✉️</span>
              </div>
            </div>

            <div className="field">
              <label className="field-label">
                <span>كلمة المرور</span>
                <a href="/admin/forgot-password">نسيت كلمة المرور؟</a>
              </label>
              <div className="field-input-wrap">
                <input
                  className={`field-input${error ? " err" : ""}`}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => { setForm({...form,password:e.target.value}); setError(""); }}
                  onKeyDown={handleKeyDown}
                  autoComplete="current-password"
                  style={{paddingLeft:44}}
                />
                <span className="field-input-icon">🔑</span>
                <button type="button" className="pw-toggle" onClick={() => setShowPassword(v=>!v)}>
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            <button className="submit-btn" onClick={handleSubmit} disabled={submitting}>
              {submitting
                ? <><div className="spinner" />جارٍ التحقق...</>
                : <>دخول إلى لوحة التحكم <span>←</span></>}
            </button>

            <div className="divider">أو</div>
            <Link href="/" className="back-link">🌐 العودة إلى الموقع</Link>
          </div>
          <p className="form-footer">© {new Date().getFullYear()} نبض نيوز — جميع الحقوق محفوظة</p>
        </div>
      </div>
    </>
  );
}