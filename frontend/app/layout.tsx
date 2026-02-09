// app/layout.tsx
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar">
      <body>
        <Header />
        <main style={{ minHeight: "80vh", padding: "24px" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
