"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      // Redirect بعد ما loading يبقى false
      router.replace("/admin/login");
    }
  }, [loading, isAuthenticated, router]);

  // أثناء loading ما نعرضش حاجة
  if (loading) return null;

  // لو مش authenticated بعد الـ loading → هيوجه مباشرة لل login
  if (!isAuthenticated) return null;

  return <>{children}</>;
}