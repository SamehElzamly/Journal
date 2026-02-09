// components/home/LatestNews.tsx
export default function LatestNews() {
  return (
    <section>
      <h2 style={{ marginBottom: "16px" }}>Latest News</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {["خبر عاجل", "تصريح مهم", "حدث جديد"].map((n, i) => (
          <li key={i} style={{
            padding: "12px 0",
            borderBottom: "1px solid #e5e7eb"
          }}>
            {n}
          </li>
        ))}
      </ul>
    </section>
  );
}
