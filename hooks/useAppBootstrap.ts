import {
  HindSiliguri_400Regular,
  HindSiliguri_600SemiBold,
  HindSiliguri_700Bold,
} from "@expo-google-fonts/hind-siliguri";
import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import type NetInfoModule from "@react-native-community/netinfo";
import axios from "axios";
import { useFonts } from "expo-font";
import * as Network from "expo-network";
import { useEffect, useState } from "react";
import { NativeModules } from "react-native";
import { useAuthStore } from "@/store/authStore";
import { useLanguageStore } from "@/store/languageStore";

const MIN_DISPLAY_MS = 1500;
const SLOW_SERVER_MS = 4000;
const SAFETY_TIMEOUT_MS = 8000;
const HEALTH_TIMEOUT_MS = 20000;

export interface AppBootstrapState {
  ready: boolean;
  isSlowServer: boolean;
  isOffline: boolean;
}

function buildHealthUrl(): string | null {
  const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (!apiUrl) return null;
  const base = apiUrl.replace(/\/api\/v1\/?$/, "").replace(/\/$/, "");
  return `${base}/health`;
}

function subscribeConnectivity(onChange: (offline: boolean) => void): () => void {
  // NetInfo throws at import time if the native module is not in the current dev binary.
  if (NativeModules.RNCNetInfo) {
    try {
      const NetInfo =
        require("@react-native-community/netinfo").default as typeof NetInfoModule;
      void NetInfo.fetch().then((s) => onChange(s.isConnected === false));
      return NetInfo.addEventListener((s) => onChange(s.isConnected === false));
    } catch {
      // Fall through to expo-network if NetInfo fails to initialize.
    }
  }

  void Network.getNetworkStateAsync().then((s) => onChange(s.isConnected === false));
  const sub = Network.addNetworkStateListener((s) => onChange(s.isConnected === false));
  return () => sub.remove();
}

export function useAppBootstrap(): AppBootstrapState {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    HindSiliguri_400Regular,
    HindSiliguri_600SemiBold,
    HindSiliguri_700Bold,
  });

  const isAuthHydrated = useAuthStore((state) => state.isHydrated);
  const hydrateAuth = useAuthStore((state) => state.hydrate);
  const isLangHydrated = useLanguageStore((state) => state.isHydrated);
  const hydrateLang = useLanguageStore((state) => state.hydrate);

  const [minDisplayDone, setMinDisplayDone] = useState(false);
  const [safetyTimedOut, setSafetyTimedOut] = useState(false);
  const [isSlowServer, setIsSlowServer] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    void Promise.all([hydrateAuth(), hydrateLang()]);

    // Minimum display duration keeps the branded loading screen from flickering on fast devices.
    const minTimer = setTimeout(() => setMinDisplayDone(true), MIN_DISPLAY_MS);
    // Hard cap ensures startup never hangs indefinitely if a resource stalls.
    const safetyTimer = setTimeout(() => setSafetyTimedOut(true), SAFETY_TIMEOUT_MS);

    let healthPending = true;
    const slowTimer = setTimeout(() => {
      if (healthPending) setIsSlowServer(true);
    }, SLOW_SERVER_MS);

    const healthUrl = buildHealthUrl();
    if (healthUrl) {
      // Warm up sleeping free-tier Render instance without blocking app launch.
      void axios
        .get(healthUrl, { timeout: HEALTH_TIMEOUT_MS })
        .catch(() => undefined)
        .finally(() => {
          healthPending = false;
          clearTimeout(slowTimer);
        });
    } else {
      healthPending = false;
      clearTimeout(slowTimer);
    }

    const unsubscribe = subscribeConnectivity(setIsOffline);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(safetyTimer);
      clearTimeout(slowTimer);
      unsubscribe();
    };
  }, [hydrateAuth, hydrateLang]);

  const fontsDone = fontsLoaded || Boolean(fontError);
  const ready =
    safetyTimedOut ||
    (fontsDone && isAuthHydrated && isLangHydrated && minDisplayDone);

  return { ready, isSlowServer, isOffline };
}
