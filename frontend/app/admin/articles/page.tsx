"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/admin/ProtectedRoute";

interface Article {
  _id: string;
  title: string;
  slug: string;
  tags: string[];
  isPublished: boolean;
  publishedAt: string;
  views: number;
  createdAt: string;
}

function timeAgo(d: string) {
  const diff = Date.now() - new Date(d).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}د`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}س`;
  return `${Math.floor(h / 24)}ي`;
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const LIMIT = 8;

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/articles?page=${page}&limit=${LIMIT}`,
        { cache: "no-store" }
      );
      const json = await res.json();
      setArticles(json.data?.items || []);
      setTotalPages(json.data?.pagination?.pages || 1);
    } catch {
      showToast("فشل تحميل المقالات", "error");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { load(); }, [load]);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`هل أنت متأكد من حذف:\n"${title}"؟`)) return;
    setDeleting(id);
    try {
      const res = await fetch(`http://localhost:5000/api/articles/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        showToast("تم حذف المقال بنجاح ✅");
        setArticles((prev) => prev.filter((a) => a._id !== id));
      } else {
        showToast("فشل الحذف", "error");
      }
    } catch {
      showToast("خطأ في الاتصال", "error");
    } finally {
      setDeleting(null);
    }
  };

  const filtered = articles.filter((a) => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" ||
      (filter === "published" && a.isPublished) ||
      (filter === "draft" && !a.isPublished);
    return matchSearch && matchFilter;
  });

  return (
    <ProtectedRoute>
      <style>{`
        .arts { font-family: 'Cairo', sans-serif; direction: rtl; }

        /* Toast */
        .toast {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          padding: 12px 24px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          z-index: 9999;
          font-family: 'Cairo', sans-serif;
          animation: toastIn 0.3s ease;
          white-space: nowrap;
        }
        .toast.success { background: #166534; color: #bbf7d0; border: 1px solid #15803d; }
        .toast.error   { background: #7f1d1d; color: #fecaca; border: 1px solid #991b1b; }
        @keyframes toastIn { from { opacity:0; transform:translateX(-50%) translateY(12px) } to { opacity:1; transform:translateX(-50%) translateY(0) } }

        /* Page header */
        .arts-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .arts-title {
          font-size: 22px;
          font-weight: 800;
          color: #f1f5f9;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .arts-title-bar { width: 4px; height: 26px; background: #f59e0b; border-radius: 2px; }
        .arts-add-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f59e0b;
          color: #0b1120;
          text-decoration: none;
          padding: 10px 20px;
          border-radius: 10px;
          font-family: 'Cairo', sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          transition: all 0.2s;
        }
        .arts-add-btn:hover { background: #fbbf24; transform: translateY(-1px); box-shadow: 0 4px 16px rgba(245,158,11,0.35); }

        /* Toolbar */
        .arts-toolbar {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }
        .arts-search-wrap {
          flex: 1;
          min-width: 200px;
          position: relative;
        }
        .arts-search {
          width: 100%;
          background: #0d1526;
          border: 1.5px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          padding: 10px 16px 10px 40px;
          color: #f1f5f9;
          font-family: 'Cairo', sans-serif;
          font-size: 13.5px;
          outline: none;
          transition: border-color 0.2s;
          direction: rtl;
        }
        .arts-search:focus { border-color: #f59e0b; }
        .arts-search::placeholder { color: #334155; }
        .arts-search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #475569;
          font-size: 15px;
          pointer-events: none;
        }
        .arts-filter-btn {
          padding: 10px 16px;
          border-radius: 10px;
          border: 1.5px solid rgba(255,255,255,0.08);
          background: #0d1526;
          color: #64748b;
          font-family: 'Cairo', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .arts-filter-btn:hover { border-color: rgba(245,158,11,0.3); color: #94a3b8; }
        .arts-filter-btn.active { background: rgba(245,158,11,0.12); border-color: #f59e0b; color: #f59e0b; }

        /* Table */
        .arts-table-wrap {
          background: #0d1526;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          overflow: hidden;
        }
        .arts-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13.5px;
        }
        .arts-table th {
          padding: 13px 16px;
          text-align: right;
          color: #475569;
          font-weight: 700;
          font-size: 12px;
          background: rgba(255,255,255,0.02);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          text-transform: uppercase;
          letter-spacing: 0.4px;
          white-space: nowrap;
        }
        .arts-table td {
          padding: 13px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          color: #94a3b8;
          vertical-align: middle;
        }
        .arts-table tr:last-child td { border-bottom: none; }
        .arts-table tbody tr { transition: background 0.15s; }
        .arts-table tbody tr:hover { background: rgba(255,255,255,0.02); }

        .art-title-cell {
          color: #e2e8f0;
          font-weight: 600;
          max-width: 260px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: block;
        }
        .art-slug { font-size: 11px; color: #334155; margin-top: 2px; }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11.5px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 20px;
          white-space: nowrap;
        }
        .status-badge.pub { background: rgba(34,197,94,0.12); color: #22c55e; }
        .status-badge.draft { background: rgba(245,158,11,0.12); color: #f59e0b; }
        .status-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }

        .tag-chip {
          display: inline-block;
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 8px;
          background: rgba(255,255,255,0.05);
          color: #64748b;
          margin-left: 4px;
        }

        .action-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 12px;
          border-radius: 8px;
          font-family: 'Cairo', sans-serif;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          border: none;
        }
        .action-edit { background: rgba(59,130,246,0.1); color: #60a5fa; }
        .action-edit:hover { background: rgba(59,130,246,0.2); }
        .action-delete { background: rgba(239,68,68,0.1); color: #f87171; }
        .action-delete:hover { background: rgba(239,68,68,0.2); }
        .action-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        /* Empty & loading */
        .arts-empty {
          text-align: center;
          padding: 60px 20px;
          color: #334155;
          font-size: 15px;
        }
        .arts-loading-row td { padding: 16px; }
        .sk-cell {
          height: 13px;
          border-radius: 5px;
          background: linear-gradient(90deg,#0f172a 25%,#1e293b 50%,#0f172a 75%);
          background-size: 200% 100%;
          animation: shimmer 1.6s infinite;
        }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }

        /* Pagination */
        .arts-pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-top: 1px solid rgba(255,255,255,0.06);
          flex-wrap: wrap;
          gap: 10px;
        }
        .arts-page-info { font-size: 13px; color: #475569; }
        .arts-page-btns { display: flex; gap: 6px; }
        .page-btn {
          width: 34px; height: 34px;
          border-radius: 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          color: #64748b;
          font-family: 'Cairo', sans-serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .page-btn:hover:not(:disabled) { background: rgba(245,158,11,0.1); border-color: #f59e0b; color: #f59e0b; }
        .page-btn.active { background: #f59e0b; border-color: #f59e0b; color: #0b1120; font-weight: 700; }
        .page-btn:disabled { opacity: 0.3; cursor: not-allowed; }

        @media (max-width: 700px) {
          .col-tags, .col-views, .col-date { display: none; }
        }
      `}</style>

      {toast && <div className={`toast ${toast.type}`}>{toast.msg}</div>}

      <div className="arts">
        {/* Header */}
        <div className="arts-header">
          <h1 className="arts-title">
            <span className="arts-title-bar" />
            إدارة المقالات
          </h1>
          <Link href="/admin/articles/new" className="arts-add-btn">
            + مقال جديد
          </Link>
        </div>

        {/* Toolbar */}
        <div className="arts-toolbar">
          <div className="arts-search-wrap">
            <span className="arts-search-icon">🔍</span>
            <input
              className="arts-search"
              placeholder="البحث في المقالات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {(["all", "published", "draft"] as const).map((f) => (
            <button
              key={f}
              className={`arts-filter-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {{ all: "الكل", published: "منشورة ✅", draft: "مسودات 📝" }[f]}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="arts-table-wrap">
          <table className="arts-table">
            <thead>
              <tr>
                <th>العنوان</th>
                <th>الحالة</th>
                <th className="col-tags">الوسوم</th>
                <th className="col-views">المشاهدات</th>
                <th className="col-date">التاريخ</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: LIMIT }).map((_, i) => (
                    <tr key={i} className="arts-loading-row">
                      <td><div className="sk-cell" style={{ width: "70%" }} /></td>
                      <td><div className="sk-cell" style={{ width: 60, borderRadius: 10 }} /></td>
                      <td className="col-tags"><div className="sk-cell" style={{ width: 40, borderRadius: 8 }} /></td>
                      <td className="col-views"><div className="sk-cell" style={{ width: 35 }} /></td>
                      <td className="col-date"><div className="sk-cell" style={{ width: 40 }} /></td>
                      <td><div className="sk-cell" style={{ width: 80, borderRadius: 8 }} /></td>
                    </tr>
                  ))
                : filtered.length === 0
                ? (
                  <tr>
                    <td colSpan={6} className="arts-empty">
                      لا توجد مقالات مطابقة
                    </td>
                  </tr>
                )
                : filtered.map((a) => (
                    <tr key={a._id}>
                      <td>
                        <span className="art-title-cell">{a.title}</span>
                        <span className="art-slug">/{a.slug}</span>
                      </td>
                      <td>
                        <span className={`status-badge ${a.isPublished ? "pub" : "draft"}`}>
                          <span className="status-dot" />
                          {a.isPublished ? "منشور" : "مسودة"}
                        </span>
                      </td>
                      <td className="col-tags">
                        {a.tags?.slice(0, 2).map((t) => (
                          <span key={t} className="tag-chip">{t}</span>
                        ))}
                      </td>
                      <td className="col-views">{a.views?.toLocaleString("ar") ?? "—"}</td>
                      <td className="col-date" style={{ fontSize: 12 }}>{timeAgo(a.publishedAt || a.createdAt)}</td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <Link href={`/admin/articles/${a._id}`} className="action-btn action-edit">
                            ✏️ تحرير
                          </Link>
                          <button
                            className="action-btn action-delete"
                            onClick={() => handleDelete(a._id, a.title)}
                            disabled={deleting === a._id}
                          >
                            {deleting === a._id ? "..." : "🗑"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div className="arts-pagination">
              <span className="arts-page-info">
                صفحة {page} من {totalPages}
              </span>
              <div className="arts-page-btns">
                <button className="page-btn" onClick={() => setPage(1)} disabled={page === 1}>«</button>
                <button className="page-btn" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                  return (
                    <button key={p} className={`page-btn${p === page ? " active" : ""}`} onClick={() => setPage(p)}>{p}</button>
                  );
                })}
                <button className="page-btn" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
                <button className="page-btn" onClick={() => setPage(totalPages)} disabled={page === totalPages}>»</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}