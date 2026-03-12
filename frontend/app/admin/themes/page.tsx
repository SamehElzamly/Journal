"use client";

import ProtectedRoute from "@/components/admin/ProtectedRoute";
import { useEffect, useState } from "react";

interface Theme {
  _id: string;
  name: string;
  isActive: boolean;
  colors: { primary: string; secondary: string; background: string; text: string };
  font: { family: string };
  layout: string;
  darkMode: boolean;
}

const FONT_OPTIONS = ["Cairo", "Tajawal", "Almarai", "IBM Plex Sans Arabic", "Noto Sans Arabic"];
const LAYOUT_OPTIONS = ["default", "magazine", "minimal", "classic"];

export default function ThemesPage() {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Theme | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/themes")
      .then((r) => r.json())
      .then((res) => setThemes(res.data?.items || res.data || []))
      .catch(() => showToast("فشل تحميل الثيمات", "error"))
      .finally(() => setLoading(false));
  }, []);

  const handleActivate = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/themes/${id}/activate`, {
        method: "POST",
        credentials: "include",
      });
      if (res.ok) {
        setThemes((prev) => prev.map((t) => ({ ...t, isActive: t._id === id })));
        showToast("تم تفعيل الثيم بنجاح ✅");
      } else showToast("فشل التفعيل", "error");
    } catch { showToast("خطأ في الاتصال", "error"); }
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:5000/api/themes/${editing._id}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      if (res.ok) {
        setThemes((prev) => prev.map((t) => t._id === editing._id ? editing : t));
        showToast("تم حفظ الثيم ✅");
        setEditing(null);
      } else showToast("فشل الحفظ", "error");
    } catch { showToast("خطأ في الاتصال", "error"); }
    finally { setSaving(false); }
  };

  const updateEditing = (path: string, value: any) => {
    if (!editing) return;
    const keys = path.split(".");
    setEditing((prev: any) => {
      const copy = JSON.parse(JSON.stringify(prev));
      let cur = copy;
      for (let i = 0; i < keys.length - 1; i++) cur = cur[keys[i]];
      cur[keys[keys.length - 1]] = value;
      return copy;
    });
  };

  return (
    <ProtectedRoute>
      <style>{`
        @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(12px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

        .themes { font-family:'Cairo',sans-serif; direction:rtl; }

        .toast {
          position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
          padding:12px 24px; border-radius:12px; font-size:14px; font-weight:600;
          z-index:9999; font-family:'Cairo',sans-serif; animation:toastIn .3s ease; white-space:nowrap;
        }
        .toast.success { background:#166534; color:#bbf7d0; border:1px solid #15803d; }
        .toast.error   { background:#7f1d1d; color:#fecaca; border:1px solid #991b1b; }

        .themes-header { margin-bottom:28px; }
        .themes-header h1 {
          font-size:22px; font-weight:800; color:#f1f5f9;
          display:flex; align-items:center; gap:8px; margin-bottom:4px;
        }
        .themes-header-bar { width:4px; height:26px; background:#f59e0b; border-radius:2px; }
        .themes-header p { font-size:13px; color:#475569; }

        .themes-grid {
          display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:20px;
          margin-bottom:32px;
        }

        .theme-card {
          background:#0d1526; border:1.5px solid rgba(255,255,255,0.06);
          border-radius:16px; overflow:hidden; transition:border-color .2s, transform .2s;
        }
        .theme-card:hover { border-color:rgba(255,255,255,0.12); transform:translateY(-2px); }
        .theme-card.active { border-color:#f59e0b; }

        .theme-preview {
          height:100px; position:relative; display:flex; align-items:center;
          justify-content:center; gap:8px;
        }
        .theme-preview-swatch {
          width:28px; height:28px; border-radius:8px; border:2px solid rgba(255,255,255,0.15);
        }
        .theme-active-badge {
          position:absolute; top:10px; right:10px;
          background:#f59e0b; color:#0b1120;
          font-size:10px; font-weight:800; padding:3px 10px; border-radius:10px;
        }

        .theme-body { padding:16px; }
        .theme-name { font-size:15px; font-weight:700; color:#f1f5f9; margin-bottom:4px; }
        .theme-meta { font-size:12px; color:#475569; margin-bottom:14px; }
        .theme-actions { display:flex; gap:8px; }

        .btn {
          padding:8px 16px; border-radius:9px;
          font-family:'Cairo',sans-serif; font-size:12.5px; font-weight:700;
          cursor:pointer; transition:all .2s; border:none;
          display:flex; align-items:center; gap:6px;
        }
        .btn:disabled { opacity:.4; cursor:not-allowed; }
        .btn-outline { background:transparent; color:#64748b; border:1.5px solid rgba(255,255,255,0.08); }
        .btn-outline:hover:not(:disabled) { border-color:rgba(245,158,11,.4); color:#94a3b8; }
        .btn-primary { background:#f59e0b; color:#0b1120; }
        .btn-primary:hover:not(:disabled) { background:#fbbf24; }
        .btn-success { background:#15803d; color:#f0fdf4; }
        .btn-success:hover:not(:disabled) { background:#166534; }

        /* Skeleton */
        .sk-card {
          height:220px; border-radius:16px;
          background:linear-gradient(90deg,#0f172a 25%,#1e293b 50%,#0f172a 75%);
          background-size:200% 100%; animation:shimmer 1.6s infinite;
        }

        /* Editor modal */
        .editor-overlay {
          position:fixed; inset:0; background:rgba(0,0,0,.7); z-index:500;
          display:flex; align-items:center; justify-content:center; padding:20px;
        }
        .editor-modal {
          background:#0d1526; border:1px solid rgba(255,255,255,0.1);
          border-radius:20px; width:min(540px,100%); max-height:90vh;
          overflow-y:auto; font-family:'Cairo',sans-serif; direction:rtl;
        }
        .editor-modal-header {
          display:flex; align-items:center; justify-content:space-between;
          padding:20px 24px; border-bottom:1px solid rgba(255,255,255,0.06);
          position:sticky; top:0; background:#0d1526; z-index:1;
        }
        .editor-modal-title { font-size:17px; font-weight:800; color:#f1f5f9; }
        .editor-modal-close {
          width:32px; height:32px; border-radius:8px; background:rgba(255,255,255,.05);
          border:none; color:#64748b; cursor:pointer; font-size:16px; display:flex;
          align-items:center; justify-content:center; transition:all .2s;
        }
        .editor-modal-close:hover { background:rgba(239,68,68,.1); color:#f87171; }
        .editor-modal-body { padding:24px; display:flex; flex-direction:column; gap:20px; }
        .editor-modal-footer {
          padding:16px 24px; border-top:1px solid rgba(255,255,255,.06);
          display:flex; justify-content:flex-end; gap:10px;
          position:sticky; bottom:0; background:#0d1526;
        }

        .editor-section-title {
          font-size:12px; font-weight:700; color:#475569;
          text-transform:uppercase; letter-spacing:.5px; margin-bottom:12px;
          display:flex; align-items:center; gap:7px;
        }
        .editor-section-title::after { content:''; flex:1; height:1px; background:rgba(255,255,255,.06); }

        .colors-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
        .color-field label { font-size:12.5px; color:#64748b; font-weight:600; margin-bottom:6px; display:block; }
        .color-row { display:flex; align-items:center; gap:8px; }
        .color-swatch { width:36px; height:36px; border-radius:8px; border:none; cursor:pointer; padding:0; overflow:hidden; }
        .color-hex {
          flex:1; background:#070d1a; border:1.5px solid rgba(255,255,255,.08);
          border-radius:8px; padding:8px 10px; color:#f1f5f9;
          font-family:monospace; font-size:13px; outline:none; transition:border-color .2s;
          direction:ltr; text-align:left;
        }
        .color-hex:focus { border-color:#f59e0b; }

        .field-select-sm {
          width:100%; background:#070d1a; border:1.5px solid rgba(255,255,255,.08);
          border-radius:10px; padding:10px 14px; color:#f1f5f9;
          font-family:'Cairo',sans-serif; font-size:13.5px; outline:none;
          transition:border-color .2s; direction:rtl; cursor:pointer;
        }
        .field-select-sm:focus { border-color:#f59e0b; }
        .field-select-sm option { background:#0d1526; }

        .dark-toggle {
          display:flex; align-items:center; justify-content:space-between;
          padding:12px 16px; background:#070d1a;
          border:1.5px solid rgba(255,255,255,.08); border-radius:10px;
          cursor:pointer; transition:border-color .2s; user-select:none;
        }
        .dark-toggle:hover { border-color:rgba(245,158,11,.3); }
        .dark-toggle-label { font-size:13.5px; font-weight:600; color:#e2e8f0; }
        .toggle-sw {
          width:40px; height:22px; border-radius:11px; background:rgba(255,255,255,.08);
          position:relative; transition:background .3s;
        }
        .toggle-sw.on { background:#f59e0b; }
        .toggle-kn {
          position:absolute; top:3px; right:3px;
          width:16px; height:16px; border-radius:50%;
          background:#fff; transition:transform .3s;
        }
        .toggle-sw.on .toggle-kn { transform:translateX(-18px); }
      `}</style>

      {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

      <div className="themes">
        <div className="themes-header">
          <h1><span className="themes-header-bar" />إدارة الثيمات</h1>
          <p>تخصيص مظهر الموقع من الألوان والخطوط والتخطيط</p>
        </div>

        <div className="themes-grid">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="sk-card" />)
            : themes.length === 0
            ? <p style={{ color: "#475569", fontSize: 14 }}>لا توجد ثيمات متاحة</p>
            : themes.map((theme) => (
                <div key={theme._id} className={`theme-card${theme.isActive ? " active" : ""}`}>
                  <div
                    className="theme-preview"
                    style={{ background: theme.colors.background }}
                  >
                    {theme.isActive && <span className="theme-active-badge">✓ مفعّل</span>}
                    {Object.values(theme.colors).map((c, i) => (
                      <div key={i} className="theme-preview-swatch" style={{ background: c }} />
                    ))}
                  </div>
                  <div className="theme-body">
                    <div className="theme-name">{theme.name}</div>
                    <div className="theme-meta">
                      {theme.font.family} · {theme.layout} · {theme.darkMode ? "داكن 🌙" : "فاتح ☀️"}
                    </div>
                    <div className="theme-actions">
                      <button
                        className="btn btn-outline"
                        onClick={() => setEditing(JSON.parse(JSON.stringify(theme)))}
                      >✏️ تحرير</button>
                      {!theme.isActive && (
                        <button
                          className="btn btn-success"
                          onClick={() => handleActivate(theme._id)}
                        >✓ تفعيل</button>
                      )}
                      {theme.isActive && (
                        <span style={{ fontSize: 12, color: "#22c55e", fontWeight: 700, alignSelf: "center", marginRight: 4 }}>
                          ✓ مفعّل حالياً
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>

      {/* Edit modal */}
      {editing && (
        <div className="editor-overlay" onClick={(e) => { if (e.target === e.currentTarget) setEditing(null); }}>
          <div className="editor-modal">
            <div className="editor-modal-header">
              <span className="editor-modal-title">تحرير الثيم: {editing.name}</span>
              <button className="editor-modal-close" onClick={() => setEditing(null)}>✕</button>
            </div>

            <div className="editor-modal-body">
              {/* Colors */}
              <div>
                <div className="editor-section-title">الألوان</div>
                <div className="colors-grid">
                  {(["primary", "secondary", "background", "text"] as const).map((key) => (
                    <div key={key} className="color-field">
                      <label>{{ primary: "اللون الرئيسي", secondary: "اللون الثانوي", background: "الخلفية", text: "النص" }[key]}</label>
                      <div className="color-row">
                        <input
                          type="color"
                          className="color-swatch"
                          value={editing.colors[key]}
                          onChange={(e) => updateEditing(`colors.${key}`, e.target.value)}
                        />
                        <input
                          className="color-hex"
                          value={editing.colors[key]}
                          onChange={(e) => updateEditing(`colors.${key}`, e.target.value)}
                          placeholder="#000000"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Font */}
              <div>
                <div className="editor-section-title">الخط</div>
                <select
                  className="field-select-sm"
                  value={editing.font.family}
                  onChange={(e) => updateEditing("font.family", e.target.value)}
                >
                  {FONT_OPTIONS.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              {/* Layout */}
              <div>
                <div className="editor-section-title">التخطيط</div>
                <select
                  className="field-select-sm"
                  value={editing.layout}
                  onChange={(e) => updateEditing("layout", e.target.value)}
                >
                  {LAYOUT_OPTIONS.map((l) => (
                    <option key={l} value={l}>{{ default: "افتراضي", magazine: "مجلة", minimal: "بسيط", classic: "كلاسيكي" }[l] || l}</option>
                  ))}
                </select>
              </div>

              {/* Dark mode */}
              <div>
                <div className="editor-section-title">الوضع</div>
                <div
                  className="dark-toggle"
                  onClick={() => updateEditing("darkMode", !editing.darkMode)}
                >
                  <span className="dark-toggle-label">
                    {editing.darkMode ? "🌙 الوضع الداكن" : "☀️ الوضع الفاتح"}
                  </span>
                  <div className={`toggle-sw${editing.darkMode ? " on" : ""}`}>
                    <div className="toggle-kn" />
                  </div>
                </div>
              </div>
            </div>

            <div className="editor-modal-footer">
              <button className="btn btn-outline" onClick={() => setEditing(null)}>إلغاء</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? "جارٍ الحفظ..." : "💾 حفظ التغييرات"}
              </button>
            </div>
          </div>
        </div>
      )}
    </ProtectedRoute>
  );
}