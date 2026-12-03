import React, { type ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors, radius, shadows, sizes, spacing } from "@/constants/theme";

export type CardVariant = "elevated" | "outlined" | "tinted";

export interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  padded?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

const CARD_VARIANTS: Record<CardVariant, ViewStyle> = {
  elevated: {
    backgroundColor: colors.card,
    ...shadows.card,
  },
  outlined: {
    backgroundColor: colors.card,
    borderWidth: sizes.borderThin,
    borderColor: colors.border,
    ...shadows.soft,
  },
  tinted: {
    backgroundColor: colors.background,
    borderWidth: sizes.borderThin,
    borderColor: colors.border,
  },
};

export function Card({
  children,
  variant = "elevated",
  padded = true,
  onPress,
  style,
}: CardProps) {
  const cardStyle = [
    styles.base,
    CARD_VARIANTS[variant],
    padded ? styles.padded : undefined,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [...cardStyle, pressed ? styles.pressed : undefined]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: { borderRadius: radius.card },
  padded: { padding: spacing.md },
  pressed: { opacity: 0.92 },
});
