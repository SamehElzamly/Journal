// app/admin/articles/[id]/page.tsx
// Paste this content into: frontend/app/admin/articles/[id]/page.tsx

import ArticleEditor from "@/components/admin/ArticleEditor";

export default function EditArticlePage({ params }: any) {
  return <ArticleEditor id={params.id} />;
}