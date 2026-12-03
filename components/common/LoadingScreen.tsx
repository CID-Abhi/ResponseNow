import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  View,
  type LayoutChangeEvent,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/components/ui";
import { colors, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import { IndeterminateBar } from "./IndeterminateBar";
import { Logo } from "./Logo";
import { PulseRings } from "./PulseRings";

export interface LoadingScreenProps {
  isSlowServer?: boolean;
  isOffline?: boolean;
  onLayout?: (event: LayoutChangeEvent) => void;
}

export function LoadingScreen({
  isSlowServer = false,
  isOffline = false,
  onLayout,
}: LoadingScreenProps) {
  const { t } = useT();
  const insets = useSafeAreaInsets();
  const [reduceMotion, setReduceMotion] = useState(false);

  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.85)).current;
  const wordmarkOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((on) => {
      if (mounted) setReduceMotion(on);
    });
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduceMotion);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) logoScale.setValue(1);
    const ease = Easing.out(Easing.cubic);
    const fade = (val: Animated.Value, duration: number, easing?: (v: number) => number) =>
      Animated.timing(val, { toValue: 1, duration, easing, useNativeDriver: true });

    const logoAnim = reduceMotion
      ? fade(logoOpacity, 300)
      : Animated.parallel([fade(logoOpacity, 600, ease), fade(logoScale, 600, ease)]);

    const anim = Animated.parallel([
      logoAnim,
      Animated.sequence([
        Animated.delay(200),
        fade(wordmarkOpacity, 350),
        fade(taglineOpacity, 350),
      ]),
    ]);
    anim.start();
    return () => anim.stop();
  }, [logoOpacity, logoScale, reduceMotion, taglineOpacity, wordmarkOpacity]);

  const statusText = isOffline
    ? t("loading.offline")
    : isSlowServer
      ? t("loading.slowServer")
      : t("loading.default");

  return (
    <View
      onLayout={onLayout}
      accessibilityLabel={t("loading.a11yLabel")}
      style={[
        styles.container,
        {
          paddingTop: insets.top + spacing.lg,
          paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.md,
        },
      ]}
    >
      <StatusBar style="light" />
      <View style={styles.center}>
        <View style={styles.logoStage}>
          <PulseRings reduceMotion={reduceMotion} />
          <Animated.View style={{ opacity: logoOpacity, transform: [{ scale: logoScale }] }}>
            <Logo variant="white" size={sizes.logoLg} />
          </Animated.View>
        </View>
        <Animated.View style={{ opacity: wordmarkOpacity }}>
          <Text variant="wordmark" color={colors.white} align="center">
            Response Bengal
          </Text>
        </Animated.View>
        <Animated.View style={{ opacity: taglineOpacity }}>
          <Text variant="body" color={colors.mutedLight} align="center">
            {t("loading.tagline")}
          </Text>
        </Animated.View>
      </View>

      <View style={styles.bottom}>
        <IndeterminateBar reduceMotion={reduceMotion} />
        <Text
          variant="caption"
          color={colors.mutedLight}
          align="center"
          accessibilityLiveRegion="polite"
        >
          {statusText}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.navy,
    paddingHorizontal: spacing.lg,
    justifyContent: "space-between",
    alignItems: "center",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: spacing.sm },
  logoStage: {
    width: sizes.pulseRing,
    height: sizes.pulseRing,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  bottom: { width: "100%", alignItems: "center", gap: spacing.md },
});
