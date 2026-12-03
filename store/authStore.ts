import { create } from "zustand";
import { setLogoutHandler } from "@/services/api";
import { logout as logoutRequest } from "@/services/authService";
import type { AuthTokens, User } from "@/types";
import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  getStoredUser,
  saveAuthTokens,
  saveStoredUser,
} from "@/utils/storage";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isHydrated: boolean;
  isAuthenticated: boolean;
  hydrate: () => Promise<void>;
  setSession: (user: User, tokens: AuthTokens) => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  clearSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isHydrated: false,
  isAuthenticated: false,

  hydrate: async () => {
    setLogoutHandler(() => get().clearSession());

    try {
      const [accessToken, refreshToken, user] = await Promise.all([
        getAccessToken(),
        getRefreshToken(),
        getStoredUser(),
      ]);

      const hasSession = Boolean(accessToken && user);
      set({
        user: hasSession ? user : null,
        accessToken: hasSession ? accessToken : null,
        refreshToken: hasSession ? refreshToken : null,
        isAuthenticated: hasSession,
        isHydrated: true,
      });
    } catch {
      set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        isHydrated: true,
      });
    }
  },

  setSession: async (user, tokens) => {
    await Promise.all([saveAuthTokens(tokens), saveStoredUser(user)]);
    set({
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      isAuthenticated: true,
    });
  },

  updateUser: async (user) => {
    await saveStoredUser(user);
    set({ user });
  },

  logout: async () => {
    const currentRefreshToken = get().refreshToken;
    await logoutRequest(currentRefreshToken);
    await get().clearSession();
  },

  clearSession: async () => {
    await clearAuthSession();
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });
  },
}));
