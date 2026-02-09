// components/Header.tsx
export default function Header() {
  return (
    <header style={{
      background: "#0f172a",
      color: "#fff",
      padding: "16px 32px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h2>News</h2>
      <nav style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
        <a>تكنولوجيا</a>
        <a>رياضة</a>
        <a>سياسة</a>
        <a>اقتصاد</a>
      </nav>
    </header>
  );
}
