import { Link } from "@tanstack/react-router";
import {
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import Button from "@/components/UI/button";

import type { Portal } from "../types/portal.type";

interface Props {
  portals: Portal[];
  onDelete: (id: string) => void;
}

export default function PortalTable({
  portals,
  onDelete,
}: Props) {
  return (
    <div className="rounded-2xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border p-6">
        <div>
          <h2 className="text-lg font-semibold">
            Data Portal
          </h2>

          <p className="text-sm text-muted">
            Kelola portal website sekolah.
          </p>
        </div>

        <Link to="/admin/portal/tambah">
          <Button>
            <Plus size={18} />
            Tambah Portal
          </Button>
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-background">
            <tr>
              <th className="px-6 py-4 text-left">
                Nama
              </th>

              <th className="px-6 py-4 text-left">
                URL
              </th>

              <th className="px-6 py-4 text-center">
                Urutan
              </th>

              <th className="px-6 py-4 text-center">
                Status
              </th>

              <th className="px-6 py-4 text-center">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {portals.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="py-10 text-center text-muted"
                >
                  Belum ada data portal.
                </td>
              </tr>
            )}

            {portals.map((portal) => (
              <tr
                key={portal.id}
                className="border-t border-border"
              >
                <td className="px-6 py-4 font-medium">
                  {portal.name}
                </td>

                <td className="max-w-xs truncate px-6 py-4">
                  {portal.url}
                </td>

                <td className="px-6 py-4 text-center">
                  {portal.order}
                </td>

                <td className="px-6 py-4 text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      portal.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {portal.isActive
                      ? "Aktif"
                      : "Nonaktif"}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <Link
                      to="/admin/portal/edit/$id"
                      params={{
                        id: portal.id,
                      }}
                    >
                      <button className="rounded-lg border border-border p-2 hover:bg-background">
                        <Pencil size={18} />
                      </button>
                    </Link>

                    <button
                      onClick={() =>
                        onDelete(portal.id)
                      }
                      className="rounded-lg border border-red-200 p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}