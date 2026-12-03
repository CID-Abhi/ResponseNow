import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Card, Text } from "@/components/ui";
import { colors, fontSizes, radius, spacing } from "@/constants/theme";
import { useHoldProgress } from "@/hooks/useHoldProgress";
import { useT } from "@/hooks/useT";

export interface SosButtonProps {
  onTrigger: () => void | Promise<void>;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function SosButton({
  onTrigger,
  loading = false,
  disabled = false,
  style,
}: SosButtonProps) {
  const { t } = useT();
  const isInactive = disabled || loading;
  const { isHolding, progressAnim, onPressIn, onPressOut } = useHoldProgress(
    onTrigger,
    isInactive
  );

  const fillHeight = progressAnim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });
  const fillWidth = progressAnim.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });

  const hintText = loading
    ? t("sos.sending")
    : isHolding
      ? t("sos.keepHolding")
      : t("sos.holdHint");

  return (
    <Card variant="outlined" style={[styles.card, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("sos.holdHint")}
        disabled={isInactive}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={styles.pressable}
      >
        <View style={styles.outerCircle}>
          <Animated.View style={[styles.circleFill, { height: fillHeight }]} />
          <View style={styles.innerCircle}>
            {loading ? (
              <ActivityIndicator size="large" color={colors.danger} />
            ) : (
              <>
                <Ionicons name="warning" size={fontSizes.xxl} color={colors.danger} />
                <Text variant="subtitle" color={colors.danger}>
                  {t("sos.title")}
                </Text>
              </>
            )}
          </View>
        </View>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressBar, { width: fillWidth }]} />
        </View>
        <Text variant="label" color={colors.danger} align="center">
          {hintText}
        </Text>
      </Pressable>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.dangerLight, borderColor: colors.danger },
  pressable: { alignItems: "center", gap: spacing.md, paddingVertical: spacing.sm },
  outerCircle: {
    width: spacing.xxl * 3 + spacing.lg,
    height: spacing.xxl * 3 + spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.danger,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  circleFill: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: colors.danger },
  innerCircle: {
    width: spacing.xxl * 2 + spacing.md,
    height: spacing.xxl * 2 + spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  progressTrack: {
    width: "100%",
    height: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.danger,
    overflow: "hidden",
  },
  progressBar: { height: "100%", backgroundColor: colors.danger },
});
