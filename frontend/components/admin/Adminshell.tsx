"use client";

import { usePathname } from "next/navigation";
import ProtectedRoute from "@/components/admin/ProtectedRoute";

// Pages inside /admin that do NOT need the sidebar or auth check
const UNPROTECTED = ["/admin/login", "/admin/forgot-password"];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPublic = UNPROTECTED.some((p) => pathname.startsWith(p));

  // Public pages (login, forgot-password) render without the shell
  if (isPublic) {
    return <>{children}</>;
  }

  // All other /admin pages are wrapped in ProtectedRoute
  // The sidebar (AdminLayout UI) is inside ProtectedRoute so it
  // only renders after auth is confirmed — no flash of protected UI
  return <ProtectedRoute>{children}</ProtectedRoute>;
}