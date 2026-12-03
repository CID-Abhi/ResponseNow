import * as SecureStore from "expo-secure-store";
import type { AuthTokens, LanguageCode, User } from "@/types";

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "auth_access_token",
  REFRESH_TOKEN: "auth_refresh_token",
  USER: "auth_user",
  LANGUAGE: "app_language",
} as const;

async function isSecureStoreSupported(): Promise<boolean> {
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

export async function getSecureItem(key: string): Promise<string | null> {
  if (!(await isSecureStoreSupported())) return null;
  return SecureStore.getItemAsync(key);
}

export async function setSecureItem(key: string, value: string): Promise<void> {
  if (!(await isSecureStoreSupported())) return;
  await SecureStore.setItemAsync(key, value);
}

export async function deleteSecureItem(key: string): Promise<void> {
  if (!(await isSecureStoreSupported())) return;
  await SecureStore.deleteItemAsync(key);
}

export async function getAccessToken(): Promise<string | null> {
  return getSecureItem(STORAGE_KEYS.ACCESS_TOKEN);
}

export async function getRefreshToken(): Promise<string | null> {
  return getSecureItem(STORAGE_KEYS.REFRESH_TOKEN);
}

export async function saveAuthTokens(tokens: AuthTokens): Promise<void> {
  await Promise.all([
    setSecureItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken),
    setSecureItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken),
  ]);
}

export async function getStoredUser(): Promise<User | null> {
  const raw = await getSecureItem(STORAGE_KEYS.USER);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export async function saveStoredUser(user: User): Promise<void> {
  await setSecureItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

export async function getStoredLanguage(): Promise<LanguageCode | null> {
  const lang = await getSecureItem(STORAGE_KEYS.LANGUAGE);
  return lang === "en" || lang === "bn" ? lang : null;
}

export async function saveStoredLanguage(language: LanguageCode): Promise<void> {
  await setSecureItem(STORAGE_KEYS.LANGUAGE, language);
}

export async function clearAuthTokens(): Promise<void> {
  await Promise.all([
    deleteSecureItem(STORAGE_KEYS.ACCESS_TOKEN),
    deleteSecureItem(STORAGE_KEYS.REFRESH_TOKEN),
  ]);
}

export async function clearAuthSession(): Promise<void> {
  await Promise.all([clearAuthTokens(), deleteSecureItem(STORAGE_KEYS.USER)]);
}
