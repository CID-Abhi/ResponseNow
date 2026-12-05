import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Card, Text } from "@/components/ui";
import { colors, fontSizes, radius, shadows, sizes, spacing } from "@/constants/theme";
import { useHoldProgress } from "@/hooks/useHoldProgress";
import { useReduceMotion } from "@/hooks/useReduceMotion";
import { useT } from "@/hooks/useT";

export interface SosButtonProps {
  onTrigger: () => void | Promise<void>;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

const OUTER_SIZE = sizes.pulseRing;
const INNER_SIZE = sizes.pulseRing - spacing.xl;

export function SosButton({ onTrigger, loading = false, disabled = false, style }: SosButtonProps) {
  const { t } = useT();
  const reduceMotion = useReduceMotion();
  const isInactive = disabled || loading;
  const { isHolding, progressAnim, onPressIn, onPressOut } = useHoldProgress(onTrigger, isInactive);

  const pulseAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (reduceMotion || isInactive) {
      pulseAnim.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(pulseAnim, { toValue: 1, duration: 1800, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [isInactive, pulseAnim, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    Animated.spring(scaleAnim, { toValue: isHolding ? 0.94 : 1, useNativeDriver: true }).start();
  }, [isHolding, reduceMotion, scaleAnim]);

  const fillHeight = progressAnim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });
  const haloScale = pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.22] });
  const haloOpacity = pulseAnim.interpolate({ inputRange: [0, 0.7, 1], outputRange: [0.35, 0.12, 0] });
  const hintText = loading ? t("sos.sending") : isHolding ? t("sos.keepHolding") : t("sos.holdHint");

  return (
    <Card variant="elevated" style={[styles.card, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("sos.holdHint")}
        disabled={isInactive}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={styles.pressable}
      >
        <View style={styles.ringStage}>
          <Animated.View style={[styles.halo, { transform: [{ scale: haloScale }], opacity: haloOpacity }]} />
          <Animated.View style={[styles.outerCircle, { transform: [{ scale: scaleAnim }] }]}>
            <Animated.View style={[styles.circleFill, { height: fillHeight }]} />
            <View style={[styles.innerCircle, isHolding && styles.innerHolding]}>
              {loading ? (
                <ActivityIndicator size="large" color={colors.danger} />
              ) : (
                <>
                  <Ionicons name="warning" size={fontSizes.xxl} color={colors.danger} />
                  <Text variant="title" weight="bold" color={colors.danger}>
                    {t("sos.title")}
                  </Text>
                </>
              )}
            </View>
          </Animated.View>
        </View>

        <View style={[styles.hintPill, isHolding && styles.hintPillActive]}>
          <Text variant="caption" weight="bold" color={isHolding ? colors.white : colors.danger} align="center">
            {hintText}
          </Text>
        </View>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: radius.xl, paddingVertical: spacing.md },
  pressable: { alignItems: "center", gap: spacing.md },
  ringStage: { width: OUTER_SIZE + spacing.xl, height: OUTER_SIZE + spacing.md, alignItems: "center", justifyContent: "center" },
  halo: { position: "absolute", width: OUTER_SIZE, height: OUTER_SIZE, borderRadius: radius.full, backgroundColor: colors.danger },
  outerCircle: {
    width: OUTER_SIZE,
    height: OUTER_SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.dangerLight,
    borderWidth: sizes.divider,
    borderColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    ...shadows.card,
  },
  circleFill: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: colors.danger },
  innerCircle: {
    width: INNER_SIZE,
    height: INNER_SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  innerHolding: { backgroundColor: colors.dangerLight },
  hintPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.dangerLight,
  },
  hintPillActive: { backgroundColor: colors.danger },
});
