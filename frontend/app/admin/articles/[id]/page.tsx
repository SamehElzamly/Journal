"use client";

import { useParams } from "next/navigation";
import ArticleEditor from "@/components/admin/ArticleEditor";
import ProtectedRoute from "@/components/admin/ProtectedRoute";

export default function EditArticlePage() {
  const params = useParams();

  return (
    <ProtectedRoute>
      <ArticleEditor id={params.id as string} />
    </ProtectedRoute>
  );
}