import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import PortalTable from "@/features/portal/components/PortalTable";
import { portalService } from "@/features/portal/services/portal.service";
import type { Portal } from "@/features/portal/types/portal.type";

export const Route = createFileRoute("/admin/portal/")({
  component: PortalPage,
});

function PortalPage() {
  const [portals, setPortals] = useState<Portal[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPortals = async () => {
    try {
      const data = await portalService.getAll();
      setPortals(data);
    } catch (error) {
      console.error(error);
      toast.error("Gagal mengambil data portal.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortals();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus portal ini?"
    );

    if (!confirmDelete) return;

    try {
      await portalService.delete(id);

      toast.success("Portal berhasil dihapus.");

      fetchPortals();
    } catch (error) {
      console.error(error);
      toast.error("Gagal menghapus portal.");
    }
  };

  if (loading) {
    return <p>Memuat data...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Portal
        </h1>

        <p className="text-muted">
          Kelola link portal website.
        </p>
      </div>

      <PortalTable
        portals={portals}
        onDelete={handleDelete}
      />
    </div>
  );
}