import { useEffect } from "react";
import { useNavigate, useLocation } from "@tanstack/react-router";
import { useAuthStore } from "#/stores/auth.store";
import { LogOut, User } from "lucide-react";
import { authService } from "#/services/auth.services";
import { toast } from "sonner";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading, clearUser } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && !user) {
      // Store the intended destination for redirect after login
      navigate({
        to: "/",
        search: { redirect: location.pathname },
      });
    }
  }, [user, loading, navigate, location.pathname]);

  const handleLogout = async () => {
    try {
      await authService.logout();
      clearUser();
      toast.success("Logout berhasil!");
      navigate({ to: "/", search: { redirect: "/" } });
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Logout gagal. Silakan coba lagi.");
    }
  };

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          <p className="text-muted">Memuat...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, don't render children (redirect will happen via useEffect)
  if (!user) {
    return null;
  }

  // Render protected content with admin layout
  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-sm">
        <div className="container-page flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <User size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-text">
                {user.displayName || "Admin"}
              </h2>
              <p className="text-xs text-muted">
                {user.email}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-text transition hover:border-primary hover:bg-primary/5 hover:text-primary"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {children}
      </main>
    </div>
  );
}