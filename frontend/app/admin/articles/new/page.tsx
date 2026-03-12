// app/admin/articles/new/page.tsx
// Paste this content into: frontend/app/admin/articles/new/page.tsx

import ArticleEditor from "@/components/admin/ArticleEditor";
import ProtectedRoute from "@/components/admin/ProtectedRoute";

export default function NewArticlePage() {
  return (
    <ProtectedRoute>
      <ArticleEditor />;
    </ProtectedRoute>
  )
}