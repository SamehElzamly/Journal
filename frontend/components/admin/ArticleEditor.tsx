"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { edit_article, get_article, new_article } from "@/api/endpoints/Articles";

interface ArticleForm {
  title: string;
  summary: string;
  content: string;
  tags: string;
  category: string;
  isPublished: boolean;
  coverImage?: string;}

const CATEGORIES = ["تكنولوجيا", "رياضة", "سياسة", "اقتصاد", "عالم", "ترفيه", "صحة", "علوم"];

// Used for BOTH new (/admin/articles/new) and edit (/admin/articles/[id])
export default function ArticleEditor({ id }: { id?: string }) {
  const router = useRouter();
  const isEdit = Boolean(id);

  const [form, setForm] = useState<ArticleForm>({
    title: "",
    summary: "",
    content: "",
    tags: "",
    category: "",
    isPublished: false,
    coverImage: "",
  });
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [wordCount, setWordCount] = useState(0);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Fetch article data in edit mode
  useEffect(() => {
    if (!isEdit) return;

    const fetchArticle = async () => {
      try {
        const data = await get_article(id!);
        setForm({
          title: data.title,
          summary: data.excerpt || "",
          content: data.content,
          tags: Array.isArray(data.tags) ? data.tags.join(", ") : "",
          category: data.category,
          isPublished: data.isPublished,
        });
      } catch {
        showToast("خطأ في جلب بيانات المقال", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id, isEdit]);

  // Update word count on content change
  useEffect(() => {
    const words = form.content.trim().split(/\s+/).filter(Boolean).length;
    setWordCount(words);
  }, [form.content]);

  const handleSave = async (publish: boolean) => {
    if (!form.title.trim()) {
      showToast("العنوان مطلوب", "error");
      return;
    }

    setSaving(true);

    const tagsArray = form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: form.title,
      excerpt: form.summary,
      content: form.content,
      category: form.category,
      tags: tagsArray,
      coverImage: form.coverImage || "",
      isPublished: publish,
    };

    try {
      if (isEdit) {
        // Edit existing article
        console.log('edit');
        
        const data = await edit_article(
          id!,
          payload.title,
          payload.excerpt,
          payload.content,
          payload.category,
          payload.tags,
          payload.coverImage || ""
        );

        if (data) {
          setForm({
            title: data.title,
            summary: data.excerpt || "",
            content: data.content,
            tags: Array.isArray(data.tags) ? data.tags.join(", ") : "",
            category: data.category,
            isPublished: data.isPublished,
          });
          showToast(publish ? "تم نشر المقال بنجاح ✓" : "تم حفظ المسودة بنجاح ✓");
        } else {
          showToast("المقال غير موجود", "error");
        }
      } else {
        // Create new article
        const data = await new_article(
          payload.title,
          payload.content,
          false
        );
        console.log(data)
        if (data) {
          showToast(publish ? "تم نشر المقال بنجاح ✓" : "تم حفظ المسودة بنجاح ✓");
          router.push(`/admin/articles/${data._id}`);
        } else {
          showToast("حدث خطأ أثناء إنشاء المقال", "error");
        }
      }
    } catch {
      showToast("خطأ في الاتصال بالخادم", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ fontFamily: "Cairo, sans-serif", direction: "rtl" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 800 }}>
          {[200, 100, 80, 300].map((w, i) => (
            <div
              key={i}
              style={{
                height: i === 2 ? 48 : i === 3 ? 200 : 44,
                borderRadius: 12,
                background: "linear-gradient(90deg,#0f172a 25%,#1e293b 50%,#0f172a 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.6s infinite",
                width: "100%",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(12px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }

        .editor { font-family: 'Cairo', sans-serif; direction: rtl; }

        .toast {
          position: fixed; bottom: 24px; left: 50%;
          transform: translateX(-50%);
          padding: 12px 24px; border-radius: 12px;
          font-size: 14px; font-weight: 600; z-index: 9999;
          font-family: 'Cairo', sans-serif; animation: toastIn 0.3s ease; white-space: nowrap;
        }
        .toast.success { background:#166534; color:#bbf7d0; border:1px solid #15803d; }
        .toast.error   { background:#7f1d1d; color:#fecaca; border:1px solid #991b1b; }

        .editor-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 28px; flex-wrap: wrap; gap: 12px;
        }
        .editor-title-wrap h1 {
          font-size: 22px; font-weight: 800; color: #f1f5f9;
          display: flex; align-items: center; gap: 8px;
        }
        .editor-title-bar { width: 4px; height: 26px; background: #f59e0b; border-radius: 2px; }
        .editor-title-wrap p { font-size: 13px; color: #475569; margin-top: 4px; }

        .editor-actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .btn {
          padding: 10px 20px; border-radius: 10px;
          font-family: 'Cairo', sans-serif; font-size: 13.5px; font-weight: 700;
          cursor: pointer; transition: all 0.2s; border: none; display: flex; align-items: center; gap: 7px;
        }
        .btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .btn-ghost { background: rgba(255,255,255,0.05); color: #64748b; border: 1px solid rgba(255,255,255,0.08); }
        .btn-ghost:hover:not(:disabled) { background: rgba(255,255,255,0.08); color: #94a3b8; }
        .btn-primary { background: #f59e0b; color: #0b1120; }
        .btn-primary:hover:not(:disabled) { background: #fbbf24; box-shadow: 0 4px 16px rgba(245,158,11,0.35); }
        .btn-success { background: #15803d; color: #f0fdf4; }
        .btn-success:hover:not(:disabled) { background: #166534; }

        .editor-body {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 20px;
          align-items: start;
        }
        @media (max-width: 860px) { .editor-body { grid-template-columns: 1fr; } }

        .editor-panel {
          background: #0d1526;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 20px;
        }
        .editor-panel:last-child { margin-bottom: 0; }
        .panel-label {
          font-size: 12px; font-weight: 700; color: #475569;
          text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 14px;
          display: flex; align-items: center; gap: 7px;
        }
        .panel-label::after {
          content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.06);
        }

        .field { margin-bottom: 18px; }
        .field:last-child { margin-bottom: 0; }
        .field-label {
          display: block; font-size: 13px; font-weight: 600;
          color: #64748b; margin-bottom: 7px;
        }
        .field-input, .field-textarea, .field-select {
          width: 100%;
          background: #070d1a;
          border: 1.5px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          padding: 11px 14px;
          color: #f1f5f9;
          font-family: 'Cairo', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
          direction: rtl;
          box-sizing: border-box;
        }
        .field-input:focus, .field-textarea:focus, .field-select:focus {
          border-color: #f59e0b;
        }
        .field-input::placeholder, .field-textarea::placeholder { color: #334155; }
        .field-textarea { resize: vertical; min-height: 120px; line-height: 1.7; }
        .field-content { min-height: 320px; line-height: 1.8; font-size: 15px; }
        .field-select { appearance: none; cursor: pointer; }
        .field-select option { background: #0d1526; }
        .field-hint { font-size: 11.5px; color: #334155; margin-top: 5px; }

        .char-count { text-align: left; font-size: 11px; color: #334155; margin-top: 4px; }
        .char-count.warn { color: #f59e0b; }

        .toggle-wrap {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 16px;
          background: #070d1a;
          border: 1.5px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          cursor: pointer;
          transition: border-color 0.2s;
          user-select: none;
        }
        .toggle-wrap:hover { border-color: rgba(245,158,11,0.3); }
        .toggle-left { display: flex; align-items: center; gap: 10px; }
        .toggle-icon { font-size: 20px; }
        .toggle-text strong { display: block; font-size: 13.5px; font-weight: 700; color: #e2e8f0; }
        .toggle-text span { font-size: 12px; color: #475569; }
        .toggle-switch {
          width: 44px; height: 24px; border-radius: 12px;
          background: rgba(255,255,255,0.08);
          position: relative; transition: background 0.3s; flex-shrink: 0;
        }
        .toggle-switch.on { background: #22c55e; }
        .toggle-knob {
          position: absolute; top: 3px; right: 3px;
          width: 18px; height: 18px; border-radius: 50%;
          background: #fff; transition: transform 0.3s;
        }
        .toggle-switch.on .toggle-knob { transform: translateX(-20px); }

        .stats-chips { display: flex; flex-direction: column; gap: 8px; }
        .stats-chip {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: #070d1a;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px;
        }
        .stats-chip-label { font-size: 12.5px; color: #475569; display: flex; align-items: center; gap: 6px; }
        .stats-chip-value { font-size: 13px; font-weight: 700; color: #94a3b8; }
      `}</style>

      {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

      <div className="editor">
        {/* Header */}
        <div className="editor-header">
          <div className="editor-title-wrap">
            <h1>
              <span className="editor-title-bar" />
              {isEdit ? "تحرير المقال" : "مقال جديد"}
            </h1>
            <p>{isEdit ? "قم بتعديل محتوى المقال وحفظ التغييرات" : "أنشئ مقالاً جديداً وأضفه للموقع"}</p>
          </div>
          <div className="editor-actions">
            <button className="btn btn-ghost" onClick={() => router.back()} disabled={saving}>
              ← رجوع
            </button>
            <button className="btn btn-ghost" onClick={() => handleSave(false)} disabled={saving}>
              {saving ? "جارٍ الحفظ..." : "💾 حفظ كمسودة"}
            </button>
            <button className="btn btn-primary" onClick={() => handleSave(true)} disabled={saving}>
              {saving ? "..." : "🚀 نشر"}
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="editor-body">
          {/* Left: content */}
          <div>
            <div className="editor-panel">
              <div className="panel-label">المحتوى الرئيسي</div>
              <div className="field">
                <label className="field-label">العنوان *</label>
                <input
                  className="field-input"
                  placeholder="أدخل عنوان المقال..."
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  maxLength={200}
                />
                <div className={`char-count${form.title.length > 150 ? " warn" : ""}`}>
                  {form.title.length}/200
                </div>
              </div>

              <div className="field">
                <label className="field-label">الملخص</label>
                <textarea
                  className="field-textarea"
                  placeholder="ملخص قصير يظهر في قوائم الأخبار..."
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  rows={3}
                  maxLength={400}
                />
                <div className={`char-count${form.summary.length > 300 ? " warn" : ""}`}>
                  {form.summary.length}/400
                </div>
              </div>

              <div className="field">
                <label className="field-label">المحتوى الكامل</label>
                <textarea
                  className="field-textarea field-content"
                  placeholder="اكتب محتوى المقال هنا..."
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={16}
                />
                <div className="field-hint">عدد الكلمات: {wordCount.toLocaleString("ar")}</div>
              </div>
            </div>
          </div>

          {/* Right: sidebar */}
          <div>
            {/* Publish */}
            <div className="editor-panel">
              <div className="panel-label">النشر</div>
              <div
                className="toggle-wrap"
                onClick={() => setForm((f) => ({ ...f, isPublished: !f.isPublished }))}
              >
                <div className="toggle-left">
                  <span className="toggle-icon">{form.isPublished ? "🟢" : "🟡"}</span>
                  <div className="toggle-text">
                    <strong>{form.isPublished ? "منشور" : "مسودة"}</strong>
                    <span>{form.isPublished ? "مرئي للزوار" : "غير منشور بعد"}</span>
                  </div>
                </div>
                <div className={`toggle-switch${form.isPublished ? " on" : ""}`}>
                  <div className="toggle-knob" />
                </div>
              </div>
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
                <button
                  className="btn btn-ghost"
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => handleSave(false)}
                  disabled={saving}
                >
                  💾 حفظ مسودة
                </button>
                <button
                  className="btn btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => handleSave(true)}
                  disabled={saving}
                >
                  🚀 {saving ? "جارٍ النشر..." : "نشر الآن"}
                </button>
              </div>
            </div>

            {/* Category & Tags */}
            <div className="editor-panel">
              <div className="panel-label">التصنيف والوسوم</div>
              <div className="field">
                <label className="field-label">الفئة</label>
                <select
                  className="field-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="">اختر فئة...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label">الوسوم</label>
                <input
                  className="field-input"
                  placeholder="تكنولوجيا, ذكاء اصطناعي, ..."
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                />
                <div className="field-hint">افصل الوسوم بفاصلة</div>
              </div>
            </div>

            {/* Stats (edit mode only) */}
            {isEdit && (
              <div className="editor-panel">
                <div className="panel-label">إحصائيات</div>
                <div className="stats-chips">
                  <div className="stats-chip">
                    <span className="stats-chip-label">📝 الكلمات</span>
                    <span className="stats-chip-value">{wordCount.toLocaleString("ar")}</span>
                  </div>
                  <div className="stats-chip">
                    <span className="stats-chip-label">⏱ وقت القراءة</span>
                    <span className="stats-chip-value">~{Math.max(1, Math.ceil(wordCount / 200))} دقائق</span>
                  </div>
                  <div className="stats-chip">
                    <span className="stats-chip-label">📊 الحالة</span>
                    <span className="stats-chip-value" style={{ color: form.isPublished ? "#22c55e" : "#f59e0b" }}>
                      {form.isPublished ? "منشور" : "مسودة"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}