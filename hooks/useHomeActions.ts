import { useRouter } from "expo-router";
import { useState } from "react";
import { dialPhoneNumber } from "@/utils/phone";

export function useHomeActions() {
  const router = useRouter();
  const [callError, setCallError] = useState<string | null>(null);
  const [isCalling, setIsCalling] = useState(false);

  const openReport = () => {
    router.push("/report");
  };

  const openStations = () => {
    router.push("/(drawer)/stations");
  };

  const openComplaints = () => {
    router.push("/(drawer)/complaints");
  };

  const callEmergency112 = async () => {
    setCallError(null);
    setIsCalling(true);
    try {
      const error = await dialPhoneNumber("112");
      if (error) {
        setCallError(error);
      }
    } finally {
      setIsCalling(false);
    }
  };

  return {
    callError,
    isCalling,
    openReport,
    openStations,
    openComplaints,
    callEmergency112,
  };
}
