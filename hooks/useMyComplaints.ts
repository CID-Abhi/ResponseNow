import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { complaintService } from "@/services/complaintService";
import { t } from "@/store/languageStore";
import type { Incident } from "@/types";

export function useMyComplaints() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<Incident[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchComplaints = useCallback(async (refreshing: boolean) => {
    if (refreshing) setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);

    try {
      const items = await complaintService.myList();
      setComplaints(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("err.generic"));
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchComplaints(false);
  }, [fetchComplaints]);

  return {
    complaints,
    isLoading,
    isRefreshing,
    error,
    refresh: useCallback(() => void fetchComplaints(true), [fetchComplaints]),
    retry: useCallback(() => void fetchComplaints(false), [fetchComplaints]),
    openComplaint: (complaint: Incident) =>
      router.push({
        pathname: "/complaint/[id]",
        params: { id: complaint.id, initialComplaint: JSON.stringify(complaint) },
      }),
    openReport: () => router.push("/report"),
  };
}
