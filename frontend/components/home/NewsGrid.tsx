// components/home/NewsGrid.tsx
const news = [
  { title: "خبر 1", desc: "وصف مختصر" },
  { title: "خبر 2", desc: "وصف مختصر" },
  { title: "خبر 3", desc: "وصف مختصر" },
];

export default function NewsGrid() {
  return (
    <section style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: "20px",
      marginBottom: "32px"
    }}>
      {news.map((item, i) => (
        <div key={i} style={{
          border: "1px solid #e5e7eb",
          padding: "16px",
          borderRadius: "10px"
        }}>
          <h3>{item.title}</h3>
          <p style={{ fontSize: "14px", color: "#64748b" }}>
            {item.desc}
          </p>
        </div>
      ))}
    </section>
  );
}
