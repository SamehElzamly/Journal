
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Article {
  _id: string;
  title: string;
  summary?: string;
  slug: string;
  tags: string[];
  isPublished: boolean;
  publishedAt: string;
  views: number;
  category?: string;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `منذ ${m} دقيقة`;
  const h = Math.floor(m / 60);
  if (h < 24) return `منذ ${h} ساعة`;
  return `منذ ${Math.floor(h / 24)} يوم`;
}

const TRENDING = ["الذكاء الاصطناعي", "كأس العالم", "الاقتصاد العالمي", "أسعار النفط", "الانتخابات", "ناسا"];

const LIST_IMGS = [
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=120&q=70",
  "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=120&q=70",
  "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=120&q=70",
  "https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=120&q=70",
  "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=120&q=70",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=120&q=70",
  "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?w=120&q=70",
];

function SkeletonRow() {
  return (
    <div className="latest-item" style={{ pointerEvents: "none" }}>
      <div className="latest-img-wrap" style={{ background: "linear-gradient(90deg,#0f172a 25%,#1e293b 50%,#0f172a 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.6s infinite" }} />
      <div style={{ flex: 1 }}>
        <div className="sk-line" style={{ width: "80%", height: 11, marginBottom: 8 }} />
        <div className="sk-line" style={{ width: "55%", height: 11 }} />
        <div className="sk-line" style={{ width: "35%", height: 10, marginTop: 8 }} />
      </div>
    </div>
  );
}

export default function LatestNews() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/articles?page=1&limit=7")
      .then((r) => r.json())
      .then((res) => {
        const published = (res.data?.items || []).filter(
          (a: Article) => a.isPublished
        );
        setArticles(published.slice(0, 7));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="latest-section">
        {/* Main list */}
        <div className="latest-list-wrap">
          <div className="latest-section-header">
            <h2 className="latest-section-title">
              <span className="latest-title-bar" />
              الأخبار العاجلة
            </h2>
            <Link href="/articles" className="latest-see-all">
              عرض الكل ←
            </Link>
          </div>

          <ul className="latest-list">
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <li key={i}><SkeletonRow /></li>
                ))
              : articles.length === 0
              ? (
                <li style={{ padding: "40px", textAlign: "center", color: "#475569" }}>
                  لا توجد أخبار حالياً
                </li>
              )
              : articles.map((article, i) => (
                  <li key={article._id}>
                    <Link href={`/articles/${article.slug}`} className="latest-item">
                      <span className="latest-number">{i + 1}</span>
                      <div className="latest-img-wrap">
                        <img
                          className="latest-img"
                          src={LIST_IMGS[i % LIST_IMGS.length]}
                          alt={article.title}
                          loading="lazy"
                        />
                      </div>
                      <div className="latest-text">
                        <h3 className="latest-title">{article.title}</h3>
                        <div className="latest-meta">
                          {(article.category || article.tags?.[0]) && (
                            <span className="latest-tag">
                              {article.category || article.tags[0]}
                            </span>
                          )}
                          <span className="latest-meta-item">
                            🕐 {timeAgo(article.publishedAt)}
                          </span>
                          <span className="latest-meta-item">
                            👁 {article.views?.toLocaleString("ar") ?? "0"}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
          </ul>
        </div>

        {/* Sidebar */}
        <aside className="latest-sidebar">
          {/* Trending topics */}
          <div className="sidebar-widget">
            <div className="widget-header">
              <div className="widget-icon">🔥</div>
              الأكثر تداولاً
            </div>
            <ul className="trending-list">
              {TRENDING.map((topic, i) => (
                <li key={topic}>
                  <Link href={`/search?q=${encodeURIComponent(topic)}`} className="trending-item">
                    <span className="trending-rank">{i + 1}</span>
                    <span className="trending-label">#{topic}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ad slot */}
          <div className="ad-placeholder">
            <strong>إعلانك هنا</strong>
            تواصل معنا للإعلان في هذا الموضع
          </div>
        </aside>
      </section>
    </>
  );
}