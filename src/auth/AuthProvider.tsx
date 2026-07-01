import { useEffect, useCallback } from "react";
import { authService } from "@/services/auth.services";
import { useAuthStore } from "@/stores/auth.store";

interface AuthProviderProps {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const { setUser, setLoading, clearUser } = useAuthStore();

  const initializeAuth = useCallback(() => {
    // Set loading state initially
    setLoading(true);

    // Listen for auth state changes from Firebase
    const unsubscribe = authService.onAuthChanged((user) => {
      if (user) {
        setUser(user);
      } else {
        clearUser();
      }
      // Auth state is now determined, stop loading
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return unsubscribe;
  }, [setUser, setLoading, clearUser]);

  useEffect(() => {
    const unsubscribe = initializeAuth();
    return () => {
      unsubscribe();
    };
  }, [initializeAuth]);

  return <>{children}</>;
}