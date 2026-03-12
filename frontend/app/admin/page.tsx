"use client";

import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { label: "لوحة التحكم", href: "/admin", icon: "⊞" },
  { label: "المقالات", href: "/admin/articles", icon: "📰" },
  { label: "إضافة مقال", href: "/admin/articles/new", icon: "✏️" },
  { label: "الثيمات", href: "/admin/themes", icon: "🎨" },
  { label: "الفئات", href: "/admin/categories", icon: "🗂" },
  { label: "الإعدادات", href: "/admin/settings", icon: "⚙️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const {logout}=useAuth()

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .adm-root {
          display: flex;
          min-height: 100vh;
          background: #070d1a;
          font-family: 'Cairo', sans-serif;
          direction: rtl;
        }

        /* ── Sidebar ── */
        .adm-sidebar {
          width: ${collapsed ? "72px" : "240px"};
          background: #0b1120;
          border-left: 1px solid rgba(255,255,255,0.06);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          z-index: 100;
          transition: width 0.25s cubic-bezier(0.4,0,0.2,1);
          overflow: hidden;
        }

        .adm-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 20px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          text-decoration: none;
          flex-shrink: 0;
          overflow: hidden;
        }
        .adm-logo-icon {
          width: 36px;
          height: 36px;
          background: #f59e0b;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          font-weight: 900;
          color: #0b1120;
          flex-shrink: 0;
        }
        .adm-logo-text {
          font-size: 16px;
          font-weight: 800;
          color: #f1f5f9;
          white-space: nowrap;
          opacity: ${collapsed ? 0 : 1};
          transition: opacity 0.2s;
        }
        .adm-logo-text span { color: #f59e0b; }

        .adm-nav {
          flex: 1;
          padding: 12px 8px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          overflow-y: auto;
          overflow-x: hidden;
        }
        .adm-nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          text-decoration: none;
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.2s;
          white-space: nowrap;
          overflow: hidden;
          position: relative;
        }
        .adm-nav-link:hover {
          background: rgba(245,158,11,0.08);
          color: #94a3b8;
        }
        .adm-nav-link.active {
          background: rgba(245,158,11,0.12);
          color: #f59e0b;
        }
        .adm-nav-link.active::before {
          content: '';
          position: absolute;
          right: 0;
          top: 6px;
          bottom: 6px;
          width: 3px;
          background: #f59e0b;
          border-radius: 2px 0 0 2px;
        }
        .adm-nav-icon {
          font-size: 18px;
          flex-shrink: 0;
          width: 22px;
          text-align: center;
        }
        .adm-nav-label {
          opacity: ${collapsed ? 0 : 1};
          transition: opacity 0.15s;
        }

        .adm-nav-divider {
          height: 1px;
          background: rgba(255,255,255,0.05);
          margin: 8px 4px;
        }

        .adm-sidebar-footer {
          padding: 12px 8px;
          border-top: 1px solid rgba(255,255,255,0.06);
          flex-shrink: 0;
        }
        .adm-collapse-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          background: none;
          border: none;
          color: #475569;
          cursor: pointer;
          font-family: 'Cairo', sans-serif;
          font-size: 13px;
          font-weight: 600;
          width: 100%;
          transition: all 0.2s;
          white-space: nowrap;
          overflow: hidden;
        }
        .adm-collapse-btn:hover { background: rgba(255,255,255,0.04); color: #94a3b8; }
        .adm-collapse-icon {
          font-size: 16px;
          flex-shrink: 0;
          width: 22px;
          text-align: center;
          transition: transform 0.3s;
          transform: ${collapsed ? "rotate(180deg)" : "rotate(0deg)"};
        }

        /* ── Top bar ── */
        .adm-topbar {
          position: fixed;
          top: 0;
          right: ${collapsed ? "72px" : "240px"};
          left: 0;
          height: 60px;
          background: #0b1120;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          z-index: 90;
          transition: right 0.25s cubic-bezier(0.4,0,0.2,1);
        }
        .adm-topbar-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .adm-mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #64748b;
          font-size: 20px;
          cursor: pointer;
          padding: 4px;
        }
        .adm-breadcrumb {
          font-size: 13px;
          color: #475569;
        }
        .adm-breadcrumb span { color: #94a3b8; font-weight: 600; }

        .adm-topbar-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .adm-topbar-btn {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 16px;
          transition: all 0.2s;
          text-decoration: none;
        }
        .adm-topbar-btn:hover { background: rgba(245,158,11,0.1); border-color: rgba(245,158,11,0.3); color: #f59e0b; }
        .adm-avatar {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          font-weight: 800;
          color: #0b1120;
          cursor: pointer;
          border: 2px solid rgba(245,158,11,0.3);
        }

        /* ── Main ── */
        .adm-main {
          flex: 1;
          margin-right: ${collapsed ? "72px" : "240px"};
          margin-top: 60px;
          padding: 28px;
          min-height: calc(100vh - 60px);
          transition: margin-right 0.25s cubic-bezier(0.4,0,0.2,1);
          overflow-x: hidden;
        }

        /* ── Mobile overlay ── */
        .adm-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 99;
        }

        @media (max-width: 768px) {
          .adm-sidebar {
            right: ${mobileOpen ? "0" : "-240px"};
            width: 240px !important;
            transition: right 0.3s cubic-bezier(0.4,0,0.2,1);
          }
          .adm-nav-label { opacity: 1 !important; }
          .adm-logo-text { opacity: 1 !important; }
          .adm-topbar { right: 0 !important; }
          .adm-main { margin-right: 0 !important; }
          .adm-mobile-toggle { display: flex; }
          .adm-overlay { display: ${mobileOpen ? "block" : "none"}; }
          .adm-collapse-btn { display: none; }
        }
      `}</style>

      <div className="adm-root">
        {/* Sidebar */}
        <aside className="adm-sidebar">
          <Link href="/admin" className="adm-logo">
            <div className="adm-logo-icon">ن</div>
            <span className="adm-logo-text">نبض <span>نيوز</span></span>
          </Link>

          <nav className="adm-nav">
            {NAV.slice(0, 4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`adm-nav-link${pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href)) ? " active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                <span className="adm-nav-icon">{item.icon}</span>
                <span className="adm-nav-label">{item.label}</span>
              </Link>
            ))}
            <div className="adm-nav-divider" />
            {NAV.slice(4).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`adm-nav-link${pathname === item.href ? " active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                <span className="adm-nav-icon">{item.icon}</span>
                <span className="adm-nav-label">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="adm-sidebar-footer">
            <Link href="/" className="adm-nav-link" target="_blank">
              <span className="adm-nav-icon">🌐</span>
              <span className="adm-nav-label">عرض الموقع</span>
            </Link>
            <button
              className="adm-collapse-btn"
              onClick={() => setCollapsed((c) => !c)}
            >
              <span className="adm-collapse-icon adm-nav-icon">⟩</span>
              <span className="adm-nav-label">طي الشريط</span>
            </button>
            <button onClick={logout}>
              تسجيل الخروج
            </button>
          </div>
        </aside>

        {/* Mobile overlay */}
        <div className="adm-overlay" onClick={() => setMobileOpen(false)} />

        {/* Top bar */}
        <div className="adm-topbar">
          <div className="adm-topbar-left">
            <button
              className="adm-mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
            >☰</button>
            <span className="adm-breadcrumb">
              لوحة التحكم › <span>
                {NAV.find((n) => n.href !== "/admin" && pathname.startsWith(n.href))?.label
                  || (pathname === "/admin" ? "الرئيسية" : "")}
              </span>
            </span>
          </div>
          <div className="adm-topbar-right">
            <Link href="/" className="adm-topbar-btn" target="_blank" title="عرض الموقع">🌐</Link>
            <button className="adm-topbar-btn" title="الإشعارات">🔔</button>
            <div className="adm-avatar" title="الملف الشخصي">A</div>
          </div>
        </div>

        {/* Page content */}
        <main className="adm-main">{children}</main>
      </div>
    </>
  );
}