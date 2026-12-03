import * as Network from "expo-network";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { sendOtp } from "@/services/authService";
import { mapAuthError } from "@/utils/authErrors";
import { isEmailValid, normalizeEmail, validateEmail } from "@/utils/validation";

export function useSignIn() {
  const router = useRouter();
  const network = Network.useNetworkState();
  const isOffline =
    network.isConnected === false || network.isInternetReachable === false;

  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const submittingRef = useRef(false);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (fieldError) {
      setFieldError(validateEmail(value));
    }
    if (apiError) {
      setApiError(null);
    }
  };

  const submit = async () => {
    if (submittingRef.current || isOffline) return;

    const validationError = validateEmail(email);
    if (validationError) {
      setFieldError(validationError);
      return;
    }

    setFieldError(null);
    setApiError(null);
    setIsLoading(true);
    submittingRef.current = true;

    try {
      const normalized = normalizeEmail(email);
      await sendOtp(normalized);
      router.push({
        pathname: "/(auth)/verify",
        params: { email: normalized },
      });
    } catch (error) {
      setApiError(mapAuthError(error));
    } finally {
      submittingRef.current = false;
      setIsLoading(false);
    }
  };

  const canContinue = !isOffline && isEmailValid(email) && !isLoading;

  return {
    email,
    fieldError,
    apiError,
    isLoading,
    isOffline,
    canContinue,
    handleEmailChange,
    submit,
  };
}
