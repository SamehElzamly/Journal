// components/home/HeroNews.tsx
export default function HeroNews() {
  return (
    <section style={{
      background: "#e5e7eb",
      padding: "40px",
      borderRadius: "12px",
      marginBottom: "32px"
    }}>
      <h1 style={{ fontSize: "32px", marginBottom: "12px" }}>
        عنوان الخبر الرئيسي هنا
      </h1>
      <p style={{ color: "#475569", maxWidth: "600px" }}>
        ملخص سريع يشد القارئ ويخليه يكمل قراءة الخبر…
      </p>
    </section>
  );
}
