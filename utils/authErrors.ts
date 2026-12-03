import axios from "axios";
import { t } from "@/store/languageStore";

export interface AuthErrorPayload {
  code?: string;
  message?: string;
  attemptsLeft?: number;
  remainingAttempts?: number;
}

interface AuthApiErrorBody {
  success?: false;
  error?: AuthErrorPayload;
}

export class AuthRequestError extends Error {
  readonly code?: string;
  readonly attemptsLeft?: number;
  readonly isNetworkError: boolean;

  constructor(
    message: string,
    options?: { code?: string; attemptsLeft?: number; isNetworkError?: boolean }
  ) {
    super(message);
    this.code = options?.code;
    this.attemptsLeft = options?.attemptsLeft;
    this.isNetworkError = Boolean(options?.isNetworkError);
  }
}

export function extractAuthError(error: unknown): AuthRequestError {
  if (error instanceof AuthRequestError) return error;

  if (axios.isAxiosError<AuthApiErrorBody>(error)) {
    if (!error.response) {
      return new AuthRequestError(t("auth.errNetwork"), { isNetworkError: true });
    }
    const payload = error.response.data?.error;
    const attemptsLeft = payload?.attemptsLeft ?? payload?.remainingAttempts;
    return new AuthRequestError(payload?.message ?? t("err.generic"), {
      code: payload?.code,
      attemptsLeft,
    });
  }

  return new AuthRequestError(
    error instanceof Error && error.message ? error.message : t("err.generic")
  );
}

export function mapAuthError(error: unknown): string {
  const err = extractAuthError(error);
  if (err.isNetworkError) return t("auth.errNetwork");

  switch (err.code) {
    case "OTP_COOLDOWN":
      return t("auth.errCooldown");
    case "RATE_LIMITED":
      return t("auth.errRateLimited");
    case "OTP_INVALID":
    case "INVALID_OTP":
      return typeof err.attemptsLeft === "number"
        ? t("auth.errWrongCodeAttempts", { count: err.attemptsLeft })
        : t("auth.errWrongCode");
    case "OTP_EXPIRED":
    case "EXPIRED_OTP":
      return t("auth.errExpired");
    case "OTP_MAX_ATTEMPTS":
    case "TOO_MANY_ATTEMPTS":
      return t("auth.errTooManyAttempts");
    default:
      return err.message || t("err.generic");
  }
}
