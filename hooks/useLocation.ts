import * as Location from "expo-location";
import { useCallback, useEffect, useRef, useState } from "react";
import { t } from "@/store/languageStore";
import type { Coords } from "@/types";

interface WatchOptions {
  timeInterval?: number;
  distanceInterval?: number;
}

function toCoords(location: Location.LocationObject): Coords {
  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    accuracy: location.coords.accuracy,
    altitude: location.coords.altitude,
    heading: location.coords.heading,
    speed: location.coords.speed,
  };
}

export function useLocation() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [permissionStatus, setPermissionStatus] =
    useState<Location.PermissionStatus | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const subscriptionRef = useRef<Location.LocationSubscription | null>(null);

  const stopWatching = useCallback(() => {
    subscriptionRef.current?.remove();
    subscriptionRef.current = null;
  }, []);

  useEffect(() => () => stopWatching(), [stopWatching]);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    try {
      const result = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(result.status);
      const granted = result.status === Location.PermissionStatus.GRANTED;
      setPermissionDenied(!granted);
      setError(granted ? null : t("err.locationDenied"));
      return granted;
    } catch {
      setError(t("err.locationUnavailable"));
      return false;
    }
  }, []);

  const getCurrentPosition = useCallback(
    async (highAccuracy = true): Promise<Coords | null> => {
      setIsLoading(true);
      try {
        const granted = await requestPermission();
        if (!granted) return null;

        const position = await Location.getCurrentPositionAsync({
          accuracy: highAccuracy
            ? Location.Accuracy.High
            : Location.Accuracy.Balanced,
        });

        const nextCoords = toCoords(position);
        setCoords(nextCoords);
        setError(null);
        return nextCoords;
      } catch {
        setError(t("err.locationUnavailable"));
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [requestPermission]
  );

  const startWatching = useCallback(
    async (
      onLocation?: (nextCoords: Coords) => void,
      options?: WatchOptions
    ): Promise<boolean> => {
      const granted = await requestPermission();
      if (!granted) return false;

      stopWatching();
      try {
        subscriptionRef.current = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: options?.timeInterval ?? 5000,
            distanceInterval: options?.distanceInterval ?? 0,
          },
          (location) => {
            const nextCoords = toCoords(location);
            setCoords(nextCoords);
            onLocation?.(nextCoords);
          }
        );
        return true;
      } catch {
        setError(t("err.locationWatch"));
        return false;
      }
    },
    [requestPermission, stopWatching]
  );

  return {
    coords,
    permissionStatus,
    permissionDenied,
    isLoading,
    error,
    requestPermission,
    getCurrentPosition,
    startWatching,
    stopWatching,
  };
}
