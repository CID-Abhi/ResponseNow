import { useCallback, useEffect, useState } from "react";
import { complaintService } from "@/services/complaintService";
import { t } from "@/store/languageStore";
import type { Incident } from "@/types";
import { dialPhoneNumber } from "@/utils/phone";

const DETAIL_REFRESH_MS = 10000;

function parseInitialComplaint(raw?: string): Incident | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Incident;
  } catch {
    return null;
  }
}

export function useComplaintDetail(id: string, initialRaw?: string) {
  const [complaint, setComplaint] = useState<Incident | null>(() =>
    parseInitialComplaint(initialRaw)
  );
  const [isLoading, setIsLoading] = useState(() => !parseInitialComplaint(initialRaw));
  const [error, setError] = useState<string | null>(null);

  const loadComplaint = useCallback(async () => {
    if (!id) {
      setIsLoading(false);
      return;
    }

    try {
      const data = await complaintService.getById(id);
      setComplaint(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("err.generic"));
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (!id) {
      setIsLoading(false);
      return;
    }

    void loadComplaint();
    const timer = setInterval(() => void loadComplaint(), DETAIL_REFRESH_MS);
    return () => clearInterval(timer);
  }, [id, loadComplaint]);

  const callStation = async () => {
    const phone = complaint?.station?.phone;
    if (!phone) return;
    const dialError = await dialPhoneNumber(phone);
    if (dialError) setError(dialError);
  };

  return { complaint, isLoading, error, reload: loadComplaint, callStation };
}
