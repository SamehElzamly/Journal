"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Article {
  _id: string;
  title: string;
  summary?: string;
  content: string;
  slug: string;
  tags: string[];
  isPublished: boolean;
  publishedAt: string;
  views: number;
  category?: string;
}

const PLACEHOLDER_IMGS = [
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80",
  "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1200&q=80",
  "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&q=80",
];

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `منذ ${m} دقيقة`;
  const h = Math.floor(m / 60);
  if (h < 24) return `منذ ${h} ساعة`;
  return `منذ ${Math.floor(h / 24)} يوم`;
}

export default function HeroNews() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/api/articles?page=1&limit=4")
      .then((r) => r.json())
      .then((res) => {
        const published = (res.data?.items || []).filter(
          (a: Article) => a.isPublished
        );
        setArticles(published.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Auto-advance
  useEffect(() => {
    if (articles.length < 2) return;
    const t = setInterval(() => setActive((a) => (a + 1) % articles.length), 6000);
    return () => clearInterval(t);
  }, [articles.length]);

  const featured = articles[active];

  return (
    <>
      {loading ? (
        <div className="hero-skeleton" />
      ) : !featured ? (
        <div
          className="hero-section"
          style={{ alignItems: "center", justifyContent: "center", minHeight: 300 }}
        >
          <p style={{ color: "#475569", fontFamily: "Cairo, sans-serif", direction: "rtl" }}>
            لا توجد أخبار حالياً
          </p>
        </div>
      ) : (
        <section className="hero-section">
          {/* Background image */}
          <img
            key={active}
            className="hero-bg"
            src={PLACEHOLDER_IMGS[active % PLACEHOLDER_IMGS.length]}
            alt=""
            aria-hidden="true"
          />
          <div className="hero-gradient" />

          {/* Side thumbnails */}
          {articles.length > 1 && (
            <div className="hero-thumbs">
              {articles.map((_, i) => (
                <button
                  key={i}
                  className={`hero-thumb${i === active ? " active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`الخبر ${i + 1}`}
                >
                  <img
                    src={PLACEHOLDER_IMGS[i % PLACEHOLDER_IMGS.length]}
                    alt=""
                  />
                </button>
              ))}
            </div>
          )}

          {/* Content */}
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              {featured.category || (featured.tags?.[0] ?? "عاجل")}
            </div>
            <h1 className="hero-title">{featured.title}</h1>
            {featured.summary && (
              <p className="hero-summary">{featured.summary}</p>
            )}
            <div className="hero-meta">
              <span className="hero-meta-item">🕐 {timeAgo(featured.publishedAt)}</span>
              <span className="hero-meta-item">👁 {featured.views?.toLocaleString("ar") ?? "0"} مشاهدة</span>
              {featured.tags?.slice(0, 2).map((t) => (
                <span key={t} className="hero-meta-item" style={{ color: "#f59e0b" }}>
                  #{t}
                </span>
              ))}
            </div>
            <Link href={`/articles/${featured.slug}`} className="hero-read-btn">
              اقرأ الخبر كاملاً ←
            </Link>
          </div>

          {/* Dots */}
          {articles.length > 1 && (
            <div className="hero-dots">
              {articles.map((_, i) => (
                <button
                  key={i}
                  className={`hero-dot${i === active ? " active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`انتقل للخبر ${i + 1}`}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}