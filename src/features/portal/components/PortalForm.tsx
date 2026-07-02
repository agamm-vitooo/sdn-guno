import { useState } from "react";

import Button from "@/components/UI/button";

import type {
  CreatePortalDto,
  Portal,
} from "../types/portal.type";

interface Props {
  initialData?: Portal;
  loading?: boolean;
  onSubmit: (data: CreatePortalDto) => Promise<void>;
}

export default function PortalForm({
  initialData,
  loading = false,
  onSubmit,
}: Props) {
  const [name, setName] = useState(initialData?.name ?? "");
  const [url, setUrl] = useState(initialData?.url ?? "");
  const [order, setOrder] = useState(initialData?.order ?? 1);
  const [isActive, setIsActive] = useState(
    initialData?.isActive ?? true
  );

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!name.trim()) {
      return;
    }

    if (!url.trim()) {
      return;
    }

    await onSubmit({
      name,
      url,
      order,
      isActive,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-border bg-surface p-6"
    >
      <div>
        <label className="mb-2 block text-sm font-medium">
          Nama Portal
        </label>

        <input
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          placeholder="Contoh: Kamus Bahasa Jawa"
          className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-primary"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          URL
        </label>

        <input
          type="url"
          value={url}
          onChange={(e) =>
            setUrl(e.target.value)
          }
          placeholder="https://..."
          className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-primary"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Urutan
        </label>

        <input
          type="number"
          min={1}
          value={order}
          onChange={(e) =>
            setOrder(Number(e.target.value))
          }
          className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-primary"
        />
      </div>

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) =>
            setIsActive(e.target.checked)
          }
        />

        <span>Portal Aktif</span>
      </label>

      <Button
        type="submit"
        loading={loading}
      >
        {initialData
          ? "Simpan Perubahan"
          : "Tambah Portal"}
      </Button>
    </form>
  );
}