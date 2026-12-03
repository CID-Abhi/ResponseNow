import { useRouter } from "expo-router";
import { useState } from "react";
import { useLocation } from "@/hooks/useLocation";
import { sosService } from "@/services/sosService";
import { t } from "@/store/languageStore";

export function useSosTrigger() {
  const router = useRouter();
  const { getCurrentPosition, permissionDenied, error: locationError } = useLocation();
  const [isTriggering, setIsTriggering] = useState(false);
  const [sosError, setSosError] = useState<string | null>(null);

  const triggerSos = async () => {
    setSosError(null);
    setIsTriggering(true);

    try {
      const coords = await getCurrentPosition(true);
      if (!coords) {
        setSosError(locationError ?? t("err.locationRequiredSos"));
        return;
      }

      const event = await sosService.create(coords);
      router.push({
        pathname: "/sos-active",
        params: {
          sosId: event.id,
          initialSos: JSON.stringify(event),
        },
      });
    } catch (error) {
      setSosError(error instanceof Error ? error.message : t("err.generic"));
    } finally {
      setIsTriggering(false);
    }
  };

  return {
    isTriggering,
    sosError: sosError ?? (permissionDenied ? locationError : null),
    permissionDenied,
    triggerSos,
  };
}
