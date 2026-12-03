import { useCallback, useEffect, useState } from "react";
import { useLocation } from "@/hooks/useLocation";
import { stationService } from "@/services/stationService";
import { t } from "@/store/languageStore";
import type { Station } from "@/types";
import { openGoogleMapsDirections } from "@/utils/maps";
import { dialPhoneNumber } from "@/utils/phone";

export function useNearbyStations() {
  const { getCurrentPosition, permissionDenied, error: locationError } = useLocation();
  const [stations, setStations] = useState<Station[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStations = useCallback(
    async (refreshing: boolean) => {
      if (refreshing) setIsRefreshing(true);
      else setIsLoading(true);
      setError(null);

      try {
        const coords = await getCurrentPosition(true);
        if (!coords) return;
        const results = await stationService.getNearby(coords);
        setStations(results);
      } catch (err) {
        setError(err instanceof Error ? err.message : t("err.generic"));
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [getCurrentPosition]
  );

  useEffect(() => {
    void loadStations(false);
  }, [loadStations]);

  const callStation = async (station: Station) => {
    if (!station.phone) return;
    const dialError = await dialPhoneNumber(station.phone);
    if (dialError) setError(dialError);
  };

  const openDirections = async (station: Station) => {
    const mapError = await openGoogleMapsDirections(station.coords);
    if (mapError) setError(mapError);
  };

  const callEmergency112 = async () => {
    const dialError = await dialPhoneNumber("112");
    if (dialError) setError(dialError);
  };

  return {
    stations,
    isLoading,
    isRefreshing,
    permissionDenied,
    error: error ?? (permissionDenied ? locationError : null),
    refresh: () => void loadStations(true),
    retry: () => void loadStations(false),
    callStation,
    openDirections,
    callEmergency112,
  };
}
