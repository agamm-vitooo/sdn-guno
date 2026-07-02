import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import PortalForm from "@/features/portal/components/PortalForm";
import { portalService } from "@/features/portal/services/portal.service";
import type { CreatePortalDto } from "@/features/portal/types/portal.type";

export const Route = createFileRoute("/admin/portal/tambah")({
  component: TambahPortalPage,
});

function TambahPortalPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    data: CreatePortalDto
  ) => {
    try {
      setLoading(true);

      await portalService.create(data);

      toast.success("Portal berhasil ditambahkan.");

      navigate({
        to: "/admin/portal",
      });
    } catch (error) {
      console.error(error);
      toast.error("Gagal menambahkan portal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Tambah Portal
        </h1>

        <p className="text-muted">
          Tambahkan portal baru.
        </p>
      </div>

      <PortalForm
        loading={loading}
        onSubmit={handleSubmit}
      />
    </div>
  );
}