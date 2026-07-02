import { useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  ChevronDown,
  LogOut,
  Search,
  Settings,
  User,
} from "lucide-react";
import { signOut } from "firebase/auth";
import { toast } from "sonner";

import icon from "@/assets/icon.webp";
import { auth } from "@/lib/firebase";
import { useAuthStore } from "@/stores/auth.store";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const [open, setOpen] = useState(false);

  const clearUser = useAuthStore((state) => state.clearUser);

  const pageTitle =
    pathname
      .split("/")
      .filter(Boolean)
      .pop()
      ?.replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase()) || "Dashboard";

  const handleLogout = async () => {
    try {
      await signOut(auth);

      clearUser();

      toast.success("Berhasil logout");

      navigate({
        to: "/",
        replace: true,
      });
    } catch (error) {
      console.error(error);

      toast.error("Gagal logout");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-6">
      {/* Left */}
      <div>
        <h1 className="text-xl font-semibold text-text">
          {pageTitle}
        </h1>

        <p className="text-sm text-muted-foreground">
          Selamat datang di Dashboard Admin
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="flex items-center gap-3 rounded-xl p-1 transition hover:bg-background"
          >
            <img
              src={icon}
              alt="Admin"
              className="h-10 w-10 rounded-full object-cover"
            />

            <div className="hidden text-left lg:block">
              <p className="text-sm font-semibold text-text">
                Administrator
              </p>
            </div>

            <ChevronDown
              size={18}
              className={`transition ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
              <button className="flex w-full items-center gap-3 px-4 py-3 text-sm hover:bg-background">
                <User size={18} />
                Profil
              </button>

              <div className="border-t border-border" />

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/30"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}