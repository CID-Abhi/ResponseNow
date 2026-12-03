import { api } from "@/services/api";
import type { ApiResponse, AuthTokens, User } from "@/types";
import { AuthRequestError, extractAuthError } from "@/utils/authErrors";
import { normalizeEmail } from "@/utils/validation";

export interface SendOtpResponse {
  message?: string;
  expiresIn?: number;
}

interface VerifyOtpResponseData {
  user: User;
  accessToken?: string;
  refreshToken?: string;
  tokens?: AuthTokens;
}

export interface AuthSession {
  user: User;
  tokens: AuthTokens;
}

export async function sendOtp(email: string): Promise<SendOtpResponse> {
  try {
    const response = await api.post<ApiResponse<SendOtpResponse>>(
      "/auth/send-otp",
      { email: normalizeEmail(email) }
    );

    if (!response.data.success) {
      throw new AuthRequestError(response.data.error.message, {
        code: response.data.error.code,
      });
    }

    return response.data.data;
  } catch (error) {
    throw extractAuthError(error);
  }
}

export async function verifyOtp(email: string, otp: string): Promise<AuthSession> {
  try {
    const response = await api.post<ApiResponse<VerifyOtpResponseData>>(
      "/auth/verify-otp",
      {
        email: normalizeEmail(email),
        otp: otp.trim(),
      }
    );

    if (!response.data.success) {
      throw new AuthRequestError(response.data.error.message, {
        code: response.data.error.code,
      });
    }

    const { user, accessToken, refreshToken, tokens } = response.data.data;
    const resolvedAccess = tokens?.accessToken ?? accessToken;
    const resolvedRefresh = tokens?.refreshToken ?? refreshToken;

    if (!user || !resolvedAccess || !resolvedRefresh) {
      throw new AuthRequestError("Invalid authentication response.");
    }

    return {
      user,
      tokens: {
        accessToken: resolvedAccess,
        refreshToken: resolvedRefresh,
      },
    };
  } catch (error) {
    throw extractAuthError(error);
  }
}

export async function logout(refreshToken?: string | null): Promise<void> {
  try {
    await api.post<ApiResponse<null>>(
      "/auth/logout",
      refreshToken ? { refreshToken } : undefined
    );
  } catch {
    // Local session still clears if the server call fails or token already expired.
  }
}
