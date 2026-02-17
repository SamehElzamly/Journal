// app/layout.tsx
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar">
      <body>
        <ProtectedRoute>
          <Header />
          <main style={{ minHeight: "80vh", padding: "24px" }}>
            {children}
          </main>
          <Footer />
        </ProtectedRoute>
      </body>
    </html>
  );
}
