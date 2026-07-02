import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import Icon from "@/assets/icon.webp";

import Button from "@/components/UI/button";
import { authService } from "@/services/auth.services";
import { useAuthStore } from "@/stores/auth.store";

export default function LoginForm() {
  const navigate = useNavigate();

  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Email wajib diisi");
      return;
    }

    if (!password.trim()) {
      toast.error("Password wajib diisi");
      return;
    }

    try {
      setSubmitting(true);
      setLoading(true);

      const credential = await authService.login(email, password);

      setUser(credential.user);

      toast.success("Login berhasil");

      await navigate({
        to: "/admin",
      });
    } catch (error: any) {
      console.error(error);

      switch (error.code) {
        case "auth/invalid-credential":
          toast.error("Email atau password salah.");
          break;

        case "auth/invalid-email":
          toast.error("Format email tidak valid.");
          break;

        case "auth/user-disabled":
          toast.error("Akun telah dinonaktifkan.");
          break;

        case "auth/too-many-requests":
          toast.error("Terlalu banyak percobaan login.");
          break;

        default:
          toast.error("Gagal login.");
      }
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-lg">
      <div className="mb-8 text-center">
        <img
          src={Icon}
          alt="Logo SD Negeri 1 Guno"
          className="mx-auto mb-4 h-20 w-20 object-contain"
        />

        <h1 className="text-2xl font-bold text-text">
          Login Administrator
        </h1>

        <p className="mt-2 text-sm text-muted">
          Masuk menggunakan akun administrator.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Email */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Email
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type="email"
              autoComplete="email"
              placeholder="admin@gmail.com"
              value={email}
              disabled={submitting}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-4 outline-none transition focus:border-primary disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>

        {/* Password */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Password
          </label>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />

            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              disabled={submitting}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-12 outline-none transition focus:border-primary disabled:cursor-not-allowed disabled:opacity-50"
            />

            <button
              type="button"
              disabled={submitting}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={submitting}
        >
          {submitting ? "Memproses..." : "Login"}
        </Button>
      </form>
    </div>
  );
}