import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useRef, useState } from "react";
import { sendOtp, verifyOtp } from "@/services/authService";
import { useAuthStore } from "@/store/authStore";
import { mapAuthError } from "@/utils/authErrors";
import { validateOtp } from "@/utils/validation";

const RESEND_COOLDOWN_SECONDS = 30;

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function useVerifyOtp(email: string) {
  const setSession = useAuthStore((state) => state.setSession);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS);
  const [resentToastVisible, setResentToastVisible] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  useEffect(() => {
    if (!resentToastVisible) return;
    const timer = setTimeout(() => setResentToastVisible(false), 3500);
    return () => clearTimeout(timer);
  }, [resentToastVisible]);

  const handleCodeChange = (value: string) => {
    setCode(value);
    if (error) setError(null);
  };

  const submit = useCallback(
    async (overrideCode?: string) => {
      if (submittingRef.current || !email) return;
      const targetCode = overrideCode ?? code;
      const validationError = validateOtp(targetCode);
      if (validationError) {
        setError(validationError);
        return;
      }

      setError(null);
      setIsVerifying(true);
      submittingRef.current = true;

      try {
        const session = await verifyOtp(email, targetCode);
        await setSession(session.user, session.tokens);
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (err) {
        setError(mapAuthError(err));
        setCode("");
      } finally {
        submittingRef.current = false;
        setIsVerifying(false);
      }
    },
    [code, email, setSession]
  );

  const resend = async () => {
    if (secondsLeft > 0 || isResending || !email) return;
    setError(null);
    setIsResending(true);

    try {
      await sendOtp(email);
      setSecondsLeft(RESEND_COOLDOWN_SECONDS);
      setResentToastVisible(true);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setIsResending(false);
    }
  };

  return {
    code,
    error,
    isVerifying,
    isResending,
    secondsLeft,
    countdownLabel: formatTimer(secondsLeft),
    resentToastVisible,
    handleCodeChange,
    submit,
    resend,
  };
}
