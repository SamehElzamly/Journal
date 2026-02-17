
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import '../../styles/header.css'

const navLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "تكنولوجيا", href: "/category/tech" },
  { label: "رياضة", href: "/category/sports" },
  { label: "سياسة", href: "/category/politics" },
  { label: "اقتصاد", href: "/category/economy" },
  { label: "عالم", href: "/category/world" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="news-header">

        {/* Ticker */}
        <div className="ticker-bar">
          <span className="ticker-label">⚡ عاجل</span>
          <div className="ticker-track" aria-live="polite">
            {[
              "رئيس الوزراء يعلن حزمة إصلاحات اقتصادية جديدة",
              "المنتخب الوطني يتأهل إلى نهائيات كأس العالم",
              "اكتشاف علمي يفتح آفاقاً جديدة في علاج السرطان",
              "البورصة تسجّل ارتفاعاً قياسياً بنهاية تعاملات اليوم",
              "رئيس الوزراء يعلن حزمة إصلاحات اقتصادية جديدة",
              "المنتخب الوطني يتأهل إلى نهائيات كأس العالم",
              "اكتشاف علمي يفتح آفاقاً جديدة في علاج السرطان",
              "البورصة تسجّل ارتفاعاً قياسياً بنهاية تعاملات اليوم",
            ].map((item, i) => (
              <span key={i} className="ticker-item">{item}</span>
            ))}
          </div>
        </div>

        {/* Main bar */}
        <div className={`header-main${scrolled ? " scrolled" : ""}`}>

          {/* Logo */}
          <Link href="/" className="logo">
            <div className="logo-icon">ن</div>
            <span className="logo-text">نبض <span>نيوز</span></span>
          </Link>

          {/* Desktop nav */}
          <ul className="desktop-nav" role="navigation" aria-label="التنقل الرئيسي">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="header-actions">
            <button
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="بحث"
              title="بحث"
            >
              🔍
            </button>
            <button className="icon-btn" aria-label="الإشعارات" title="الإشعارات">
              🔔
            </button>
            <button className="subscribe-btn" aria-label="اشترك الآن">
              اشترك الآن
            </button>
            <button
              className="icon-btn hamburger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
          <nav>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button className="mobile-subscribe">اشترك الآن</button>
        </div>
      </header>

      {/* Search overlay */}
      <div
        className={`search-overlay${searchOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="البحث"
        onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}
      >
        <div className="search-box">
          <input
            className="search-input"
            type="search"
            placeholder="ابحث في الأخبار..."
            autoFocus={searchOpen}
            aria-label="حقل البحث"
          />
          <button
            className="search-close"
            onClick={() => setSearchOpen(false)}
            aria-label="إغلاق البحث"
          >
            ✕
          </button>
          <p className="search-hint">اضغط Esc للإغلاق</p>
        </div>
      </div>
    </>
  );
}