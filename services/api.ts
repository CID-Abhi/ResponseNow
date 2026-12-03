import axios, {
  AxiosError,
  AxiosHeaders,
  type InternalAxiosRequestConfig,
} from "axios";
import type { ApiResponse, AuthTokens } from "@/types";
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  saveAuthTokens,
} from "@/utils/storage";

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

type LogoutHandler = () => void | Promise<void>;

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "";
const REFRESH_ENDPOINT = "/auth/refresh";

let logoutHandler: LogoutHandler | null = null;
// Single-flight promise prevents concurrent 401s from triggering multiple refresh requests.
let refreshPromise: Promise<string | null> | null = null;

export function setLogoutHandler(handler: LogoutHandler | null): void {
  logoutHandler = handler;
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

function setAuthorizationHeader(
  config: InternalAxiosRequestConfig,
  token: string
): void {
  const headers = AxiosHeaders.from(config.headers);
  headers.set("Authorization", `Bearer ${token}`);
  config.headers = headers;
}

async function performTokenRefresh(): Promise<string | null> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) {
    return null;
  }

  // Use a direct axios call to bypass `api` interceptors and avoid recursive 401 handling.
  const response = await axios.post<ApiResponse<Partial<AuthTokens>>>(
    `${API_BASE_URL}${REFRESH_ENDPOINT}`,
    { refreshToken },
    {
      timeout: 15000,
      headers: { "Content-Type": "application/json" },
    }
  );

  if (!response.data.success || !response.data.data.accessToken) {
    return null;
  }

  const nextTokens: AuthTokens = {
    accessToken: response.data.data.accessToken,
    refreshToken: response.data.data.refreshToken ?? refreshToken,
  };

  await saveAuthTokens(nextTokens);
  return nextTokens.accessToken;
}

async function refreshAccessTokenOnce(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = performTokenRefresh()
      .catch(() => null)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

async function handleForceLogout(): Promise<void> {
  await clearAuthTokens();
  if (logoutHandler) {
    await logoutHandler();
  }
}

api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    setAuthorizationHeader(config, token);
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const isUnauthorized = error.response?.status === 401;
    const isRefreshRequest = originalRequest?.url?.includes(REFRESH_ENDPOINT);

    if (!isUnauthorized || !originalRequest || originalRequest._retry || isRefreshRequest) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;
    const nextToken = await refreshAccessTokenOnce();

    if (!nextToken) {
      await handleForceLogout();
      return Promise.reject(error);
    }

    setAuthorizationHeader(originalRequest, nextToken);
    return api(originalRequest);
  }
);
