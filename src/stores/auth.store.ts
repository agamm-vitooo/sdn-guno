import { create } from "zustand";
import type { User } from "firebase/auth";

interface AuthState {
  user: User | null;
  role: string | null;

  loading: boolean;
  initialized: boolean;

  error: string | null;

  setUser: (user: User | null, role?: string) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  setError: (error: string | null) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,

  loading: true,
  initialized: false,

  error: null,

  setUser: (user, role = null) =>
    set({
      user,
      role,
      loading: false,
      initialized: true,
      error: null,
    }),

  setLoading: (loading) =>
    set({ loading }),

  setInitialized: (initialized) =>
    set({ initialized }),

  setError: (error) =>
    set({
      error,
      loading: false,
      initialized: true,
    }),

  clearUser: () =>
    set({
      user: null,
      role: null,
      loading: false,
      initialized: true,
      error: null,
    }),
}));