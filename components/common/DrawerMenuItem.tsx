import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";

export type DrawerItemTone = "default" | "danger";

export interface DrawerMenuItemProps {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  active?: boolean;
  tone?: DrawerItemTone;
  badgeText?: string;
}

export function DrawerMenuItem({
  label,
  icon,
  onPress,
  active = false,
  tone = "default",
  badgeText,
}: DrawerMenuItemProps) {
  const isDanger = tone === "danger";
  const textColor = isDanger ? colors.danger : active ? colors.navy : colors.textSecondary;
  const iconColor = isDanger || active ? colors.white : colors.navy;
  const iconBg = isDanger ? colors.danger : active ? colors.navy : colors.background;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        active && styles.rowActive,
        isDanger && styles.rowDanger,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={sizes.iconMd} color={iconColor} />
      </View>
      <Text
        variant="body"
        weight={active || isDanger ? "bold" : "semibold"}
        color={textColor}
        numberOfLines={1}
        style={styles.label}
      >
        {label}
      </Text>
      {badgeText ? (
        <View style={styles.pill}>
          <Text variant="caption" weight="bold" color={colors.white}>
            {badgeText}
          </Text>
        </View>
      ) : active ? (
        <View style={styles.activeDot} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: sizes.touchTarget,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.lg,
    gap: spacing.md,
  },
  rowActive: {
    backgroundColor: colors.primaryLight,
  },
  rowDanger: {
    backgroundColor: colors.dangerLight,
  },
  iconBox: {
    width: sizes.logoAuth,
    height: sizes.logoAuth,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { flex: 1, minWidth: 0 },
  activeDot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.navy,
    marginRight: spacing.xs,
  },
  pill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.danger,
  },
  pressed: { opacity: 0.8 },
});
