import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { Text } from "./Text";

export type BadgeVariant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: StyleProp<ViewStyle>;
}

interface BadgeAppearance {
  backgroundColor: string;
  borderColor: string;
  textColor: string;
}

const BADGE_VARIANTS: Record<BadgeVariant, BadgeAppearance> = {
  primary: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.border,
    textColor: colors.primary,
  },
  success: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
    textColor: colors.success,
  },
  warning: {
    backgroundColor: colors.warningLight,
    borderColor: colors.warning,
    textColor: colors.text,
  },
  danger: {
    backgroundColor: colors.dangerLight,
    borderColor: colors.danger,
    textColor: colors.danger,
  },
  info: {
    backgroundColor: colors.infoLight,
    borderColor: colors.border,
    textColor: colors.info,
  },
  neutral: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    textColor: colors.textMuted,
  },
};

export function Badge({ label, variant = "neutral", style }: BadgeProps) {
  const appearance = BADGE_VARIANTS[variant];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: appearance.backgroundColor,
          borderColor: appearance.borderColor,
        },
        style,
      ]}
    >
      <Text variant="caption" weight="semibold" color={appearance.textColor}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: sizes.borderThin,
  },
});
