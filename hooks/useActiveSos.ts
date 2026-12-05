import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "@/hooks/useLocation";
import { sosService } from "@/services/sosService";
import { t } from "@/store/languageStore";
import type { Coords, SosCloseReason, SosEvent } from "@/types";
import { dialPhoneNumber } from "@/utils/phone";

const POLL_INTERVAL_MS = 5000;

function parseInitialSos(raw?: string): SosEvent | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SosEvent;
  } catch {
    return null;
  }
}

export function useActiveSos(sosId: string, initialSosRaw?: string) {
  const router = useRouter();
  const { coords, permissionDenied, error: locationError, startWatching, stopWatching } =
    useLocation();

  const [sos, setSos] = useState<SosEvent | null>(() => parseInitialSos(initialSosRaw));
  const [isLoading, setIsLoading] = useState(() => !parseInitialSos(initialSosRaw));
  const [closingReason, setClosingReason] = useState<SosCloseReason | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const latestCoordsRef = useRef<Coords | null>(coords);

  useEffect(() => {
    latestCoordsRef.current = coords;
  }, [coords]);

  const pollStatus = useCallback(async () => {
    if (!sosId) return;
    try {
      const updated = await sosService.get(sosId);
      setSos(updated);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("err.generic"));
    } finally {
      setIsLoading(false);
    }
  }, [sosId]);

  useEffect(() => {
    if (!sosId) {
      setIsLoading(false);
      return;
    }

    void pollStatus();
    const statusTimer = setInterval(() => void pollStatus(), POLL_INTERVAL_MS);
    void startWatching(undefined, { timeInterval: POLL_INTERVAL_MS, distanceInterval: 0 });
    const locationTimer = setInterval(() => {
      const current = latestCoordsRef.current;
      if (!current) return;
      void sosService
        .updateLocation(sosId, current)
        .then(() => setLastSyncedAt(new Date().toLocaleTimeString()))
        .catch(() => {
          // Next 5-second tick retries without interrupting active SOS view.
        });
    }, POLL_INTERVAL_MS);

    return () => {
      clearInterval(statusTimer);
      clearInterval(locationTimer);
      stopWatching();
    };
  }, [pollStatus, sosId, startWatching, stopWatching]);

  const closeActiveSos = async (reason: SosCloseReason) => {
    if (!sosId || closingReason) return;
    setClosingReason(reason);
    setError(null);

    try {
      await sosService.close(sosId, reason);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      stopWatching();
      router.replace("/(drawer)");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("err.generic"));
    } finally {
      setClosingReason(null);
    }
  };

  const callNumber = async (phone: string) => {
    const dialError = await dialPhoneNumber(phone);
    if (dialError) setError(dialError);
  };

  return {
    sos,
    isLoading,
    closingReason,
    error,
    permissionDenied,
    locationError,
    lastSyncedAt,
    pollStatus,
    closeActiveSos,
    callStation: () => (sos?.station?.phone ? callNumber(sos.station.phone) : Promise.resolve()),
    callEmergency112: () => callNumber("112"),
  };
}
