import { useEffect, useState } from "react";
import {
  createFileRoute,
  useNavigate,
} from "@tanstack/react-router";
import { toast } from "sonner";

import PortalForm from "@/features/portal/components/PortalForm";
import { portalService } from "@/features/portal/services/portal.service";
import type {
  Portal,
  CreatePortalDto,
} from "@/features/portal/types/portal.type";

export const Route = createFileRoute(
  "/admin/portal/edit/$id"
)({
  component: EditPortalPage,
});

function EditPortalPage() {
  const { id } = Route.useParams();

  const navigate = useNavigate();

  const [portal, setPortal] =
    useState<Portal | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    const fetchPortal = async () => {
      try {
        const data =
          await portalService.getById(id);

        if (!data) {
          toast.error("Portal tidak ditemukan.");

          navigate({
            to: "/admin/portal",
          });

          return;
        }

        setPortal(data);
      } catch (error) {
        console.error(error);

        toast.error(
          "Gagal mengambil data portal."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPortal();
  }, [id, navigate]);

  const handleSubmit = async (
    data: CreatePortalDto
  ) => {
    try {
      setSaving(true);

      await portalService.update(id, data);

      toast.success("Portal berhasil diperbarui.");

      navigate({
        to: "/admin/portal",
      });
    } catch (error) {
      console.error(error);

      toast.error(
        "Gagal memperbarui portal."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Memuat...</p>;
  }

  if (!portal) {
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Edit Portal
        </h1>

        <p className="text-muted">
          Perbarui data portal.
        </p>
      </div>

      <PortalForm
        initialData={portal}
        loading={saving}
        onSubmit={handleSubmit}
      />
    </div>
  );
}