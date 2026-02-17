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

const CARD_IMGS = [
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=75",
  "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=600&q=75",
  "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=600&q=75",
  "https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=600&q=75",
  "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=600&q=75",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=75",
];

const CATEGORY_COLORS: Record<string, string> = {
  تكنولوجيا: "#3b82f6",
  رياضة:     "#22c55e",
  سياسة:     "#ef4444",
  اقتصاد:    "#a855f7",
  عالم:      "#f59e0b",
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}د`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}س`;
  return `${Math.floor(h / 24)}ي`;
}

function SkeletonCard() {
  return (
    <div className="news-card skeleton-card">
      <div className="card-img-wrap skeleton-img" />
      <div className="card-body">
        <div className="sk-line sk-tag" />
        <div className="sk-line sk-title" />
        <div className="sk-line sk-title short" />
        <div className="sk-line sk-meta" />
      </div>
    </div>
  );
}

export default function NewsGrid() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("الكل");

  const tabs = ["الكل", "تكنولوجيا", "رياضة", "سياسة", "اقتصاد", "عالم"];

  useEffect(() => {
    fetch("http://localhost:5000/api/articles?page=1&limit=9")
      .then((r) => r.json())
      .then((res) => {
        const published = (res.data?.items || []).filter(
          (a: Article) => a.isPublished
        );
        setArticles(published);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    activeTab === "الكل"
      ? articles
      : articles.filter(
          (a) =>
            a.category === activeTab ||
            a.tags?.includes(activeTab)
        );

  return (
    <>
      <section className="news-grid-section">
        {/* Header */}
        <div className="section-header">
          <h2 className="section-title">
            <span className="section-title-bar" />
            أحدث الأخبار
          </h2>
          <Link href="/articles" className="section-see-all">
            عرض الكل ←
          </Link>
        </div>

        {/* Tabs */}
        <div className="news-tabs" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              className={`news-tab${activeTab === tab ? " active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="news-grid">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.length === 0
            ? (
              <div className="news-empty">لا توجد أخبار في هذا القسم حالياً</div>
            )
            : filtered.map((article, i) => {
                const cat = article.category || article.tags?.[0] || "أخبار";
                const catColor = CATEGORY_COLORS[cat] ?? "#f59e0b";
                return (
                  <Link
                    key={article._id}
                    href={`/articles/${article.slug}`}
                    className="news-card"
                  >
                    <div className="card-img-wrap">
                      <img
                        className="card-img"
                        src={CARD_IMGS[i % CARD_IMGS.length]}
                        alt={article.title}
                        loading="lazy"
                      />
                      <div className="card-img-overlay" />
                      <span
                        className="card-category-badge"
                        style={{
                          background: catColor + "22",
                          color: catColor,
                          border: `1px solid ${catColor}44`,
                        }}
                      >
                        {cat}
                      </span>
                    </div>

                    <div className="card-body">
                      <h3 className="card-title">{article.title}</h3>
                      {article.summary && (
                        <p className="card-summary">{article.summary}</p>
                      )}
                      <div className="card-footer">
                        <div className="card-meta">
                          <span className="card-meta-item">
                            🕐 {timeAgo(article.publishedAt)}
                          </span>
                          <span className="card-meta-item">
                            👁 {article.views?.toLocaleString("ar") ?? "0"}
                          </span>
                        </div>
                        <span className="card-read-link">اقرأ ←</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
        </div>
      </section>
    </>
  );
}