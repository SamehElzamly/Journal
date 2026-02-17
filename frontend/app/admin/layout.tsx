// app/admin/layout.tsx
// Replace your existing admin layout with this file.
// It wraps every /admin page (except /admin/login) with auth protection.

import { AuthProvider } from "@/contexts/AuthContext";
import AdminShell from "@/components/admin/Adminshell";
import ProtectedRoute from "@/components/admin/ProtectedRoute";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <AdminShell>{children}</AdminShell>
      </ProtectedRoute>
    </AuthProvider>
  );
}