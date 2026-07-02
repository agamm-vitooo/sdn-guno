import { useEffect, useState } from "react";
import { portalService } from "../services/portal.service";
import type { Portal } from "../types/portal.type";

export function usePortal() {
  const [data, setData] = useState<Portal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portalService.getActive().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return { data, loading };
}