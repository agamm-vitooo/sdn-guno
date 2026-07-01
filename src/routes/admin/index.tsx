import { createFileRoute } from "@tanstack/react-router";
import {
  Newspaper,
  CalendarDays,
  Trophy,
  Megaphone,
  Images,
  School,
} from "lucide-react";

import ProtectedRoute from "#/auth/ProtectedRoute";

export const Route = createFileRoute("/admin/")({
  component: DashboardPage,
});

const stats = [
  {
    title: "Berita",
    value: 12,
    icon: Newspaper,
  },
  {
    title: "Agenda",
    value: 5,
    icon: CalendarDays,
  },
  {
    title: "Prestasi",
    value: 8,
    icon: Trophy,
  },
  {
    title: "Pengumuman",
    value: 3,
    icon: Megaphone,
  },
  {
    title: "Galeri",
    value: 42,
    icon: Images,
  },
  {
    title: "Program",
    value: 5,
    icon: School,
  },
];

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text">
            Dashboard
          </h1>

          <p className="mt-2 text-muted">
            Selamat datang di Dashboard Admin SD Negeri 1 Guno.
          </p>
        </div>

        {/* Statistik */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted">
                      {item.title}
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-text">
                      {item.value}
                    </h2>
                  </div>

                  <div className="rounded-xl bg-primary/10 p-3">
                    <Icon
                      size={26}
                      className="text-primary"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Menu */}
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">
            Menu Cepat
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Tambah Berita",
              "Tambah Agenda",
              "Tambah Pengumuman",
              "Upload Galeri",
            ].map((menu) => (
              <button
                key={menu}
                className="rounded-xl border border-border bg-background p-4 text-left transition hover:border-primary hover:bg-primary/5"
              >
                <p className="font-medium text-text">
                  {menu}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Aktivitas */}
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold">
            Aktivitas Terbaru
          </h2>

          <div className="space-y-4">
            <div className="rounded-xl bg-background p-4">
              <p className="font-medium">
                Berita "Lomba Pramuka" berhasil ditambahkan.
              </p>

              <span className="text-sm text-muted">
                5 menit yang lalu
              </span>
            </div>

            <div className="rounded-xl bg-background p-4">
              <p className="font-medium">
                Agenda Upacara Hari Senin diperbarui.
              </p>

              <span className="text-sm text-muted">
                1 jam yang lalu
              </span>
            </div>

            <div className="rounded-xl bg-background p-4">
              <p className="font-medium">
                Foto Galeri berhasil diunggah.
              </p>

              <span className="text-sm text-muted">
                Kemarin
              </span>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
