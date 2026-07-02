import { createFileRoute, useSearch } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";

import LoginForm from "#/auth/LoginForm";

export const Route = createFileRoute("/auth/login")({
  component: LoginPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      redirect: typeof search.redirect === 'string' ? search.redirect : '/',
    };
  },
});

function LoginPage() {
  const search = useSearch({ from: '/auth/login' });
  return (
    <main className="min-h-screen bg-background">
      <div className="container-page grid min-h-screen items-center gap-12 lg:grid-cols-2">
        <div className="hidden lg:block">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            SD Negeri 1 Guno
          </span>

          <h1 className="mt-6 text-5xl font-bold">
            Dashboard
            <span className="block text-primary">Administrator</span>
          </h1>

          <p className="mt-6 text-muted">
            Kelola seluruh informasi website sekolah melalui dashboard admin.
          </p>

          <div className="mt-10 flex h-80 items-center justify-center rounded-3xl bg-primary/5">
            <GraduationCap size={180} className="text-primary" />
          </div>
        </div>

        <div className="flex justify-center">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}