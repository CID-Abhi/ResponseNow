import axios from "axios";
import { t } from "@/store/languageStore";
import type { ApiErrorResponse } from "@/types";

export function getApiErrorMessage(
  error: unknown,
  fallback?: string
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const backendMessage = error.response?.data?.error?.message;
    if (typeof backendMessage === "string" && backendMessage.trim().length > 0) {
      return backendMessage;
    }

    if (!error.response) {
      return t("err.network");
    }
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return fallback ?? t("err.generic");
}
