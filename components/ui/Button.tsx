import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { Text } from "./Text";

export type ButtonVariant = "primary" | "secondary" | "danger";

export interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

interface VariantAppearance {
  container: ViewStyle;
  textColor: string;
  indicatorColor: string;
}

const BUTTON_VARIANTS: Record<ButtonVariant, VariantAppearance> = {
  primary: {
    container: { backgroundColor: colors.primary },
    textColor: colors.white,
    indicatorColor: colors.white,
  },
  secondary: {
    container: {
      backgroundColor: colors.surface,
      borderWidth: sizes.borderThin,
      borderColor: colors.border,
    },
    textColor: colors.primary,
    indicatorColor: colors.primary,
  },
  danger: {
    container: { backgroundColor: colors.danger },
    textColor: colors.white,
    indicatorColor: colors.white,
  },
};

export function Button({
  title,
  onPress,
  variant = "primary",
  loading = false,
  loadingLabel,
  disabled = false,
  fullWidth = true,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const isInactive = disabled || loading;
  const appearance = BUTTON_VARIANTS[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? (loading && loadingLabel ? loadingLabel : title)}
      accessibilityState={{ disabled: isInactive, busy: loading }}
      disabled={isInactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        fullWidth ? styles.fullWidth : undefined,
        appearance.container,
        pressed && !isInactive ? styles.pressed : undefined,
        isInactive ? styles.disabled : undefined,
        style,
      ]}
    >
      {loading ? (
        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" color={appearance.indicatorColor} />
          {loadingLabel ? (
            <Text variant="body" weight="bold" color={appearance.textColor}>
              {loadingLabel}
            </Text>
          ) : null}
        </View>
      ) : (
        <Text variant="body" weight="bold" color={appearance.textColor}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.button,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  loadingRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  fullWidth: { width: "100%" },
  pressed: { opacity: 0.9 },
  disabled: { opacity: 0.5 },
});
