import {
  Stack,
  useRootNavigationState,
  useRouter,
  useSegments,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { LoadingScreen } from "@/components/common";
import { colors } from "@/constants/theme";
import { useAppBootstrap } from "@/hooks/useAppBootstrap";
import { useAuthStore } from "@/store/authStore";

void SplashScreen.preventAutoHideAsync();

const AUTHENTICATED_PREFIXES = new Set([
  "(drawer)",
  "sos-active",
  "report",
  "complaint",
  "notifications",
]);
const FADE_OUT_MS = 300;

function AuthRedirectGate({ ready }: { ready: boolean }) {
  const router = useRouter();
  const segments = useSegments();
  const navigationState = useRootNavigationState();
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if ((!ready && !isHydrated) || !navigationState?.key) return;

    const inAuthGroup = segments[0] === "(auth)";
    const subRoute = (segments as readonly string[])[1];
    const isPublicLegal = inAuthGroup && (subRoute === "terms" || subRoute === "privacy");
    const inAppRoute = AUTHENTICATED_PREFIXES.has(segments[0]);

    if (!isAuthenticated && !inAuthGroup) {
      router.replace("/(auth)/signin");
    } else if (isAuthenticated && !isPublicLegal && (inAuthGroup || !inAppRoute)) {
      router.replace("/(drawer)");
    }
  }, [isAuthenticated, isHydrated, navigationState?.key, ready, router, segments]);

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  const { ready, isSlowServer, isOffline } = useAppBootstrap();
  const isAuthHydrated = useAuthStore((state) => state.isHydrated);
  const [overlayHidden, setOverlayHidden] = useState(false);
  const overlayOpacity = useRef(new Animated.Value(1)).current;
  const splashHiddenRef = useRef(false);

  const handleLoadingLayout = useCallback(() => {
    if (splashHiddenRef.current) return;
    splashHiddenRef.current = true;
    void SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    if (!ready || overlayHidden) return;

    Animated.timing(overlayOpacity, {
      toValue: 0,
      duration: FADE_OUT_MS,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setOverlayHidden(true);
    });
  }, [overlayHidden, overlayOpacity, ready]);

  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        {ready || isAuthHydrated ? <AuthRedirectGate ready={ready} /> : null}
        {!overlayHidden ? (
          <Animated.View
            pointerEvents={ready ? "none" : "auto"}
            style={[StyleSheet.absoluteFill, { opacity: overlayOpacity }]}
          >
            <LoadingScreen
              isSlowServer={isSlowServer}
              isOffline={isOffline}
              onLayout={handleLoadingLayout}
            />
          </Animated.View>
        ) : null}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.navy,
  },
});
