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

// Temporary dev flag to bypass login while the backend auth API is disconnected.
export const DEV_BYPASS_LOGIN = true;

const DEV_USER: User = {
  id: "local-dev-user",
  fullName: "Citizen",
  email: "citizen@responsebengal.local",
  role: "citizen",
};

const DEV_TOKENS: AuthTokens = {
  accessToken: "dev-access-token",
  refreshToken: "dev-refresh-token",
};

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
      if (hasSession) {
        set({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
          isHydrated: true,
        });
        return;
      }

      if (DEV_BYPASS_LOGIN) {
        set({
          user: DEV_USER,
          accessToken: DEV_TOKENS.accessToken,
          refreshToken: DEV_TOKENS.refreshToken,
          isAuthenticated: true,
          isHydrated: true,
        });
        return;
      }

      set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        isHydrated: true,
      });
    } catch {
      set({
        user: DEV_BYPASS_LOGIN ? DEV_USER : null,
        accessToken: DEV_BYPASS_LOGIN ? DEV_TOKENS.accessToken : null,
        refreshToken: DEV_BYPASS_LOGIN ? DEV_TOKENS.refreshToken : null,
        isAuthenticated: DEV_BYPASS_LOGIN,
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
