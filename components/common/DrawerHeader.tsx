import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/components/ui";
import { colors, radius, shadows, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { User } from "@/types";

export interface DrawerHeaderProps {
  user: User | null;
  active?: boolean;
  onProfilePress: () => void;
}

function getInitials(name?: string): string {
  if (!name) return "C";
  const parts = name.trim().split(/\s+/);
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("") || "C";
}

export function DrawerHeader({ user, active = false, onProfilePress }: DrawerHeaderProps) {
  const insets = useSafeAreaInsets();
  const { t } = useT();

  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("drawer.viewProfile")}
        accessibilityState={{ selected: active }}
        onPress={onProfilePress}
        style={({ pressed }) => [styles.userCard, active && styles.userCardActive, pressed && styles.pressed]}
      >
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text variant="body" weight="bold" color={colors.navy}>
              {getInitials(user?.fullName)}
            </Text>
          </View>
          <View style={styles.statusDot} />
        </View>
        <View style={styles.userText}>
          <Text variant="subtitle" weight="bold" color={colors.white} numberOfLines={1}>
            {user?.fullName ?? t("profile.title")}
          </Text>
          <Text variant="caption" color={colors.mutedLight} numberOfLines={1}>
            {user?.email ?? t("drawer.viewProfile")}
          </Text>
        </View>
        <View style={styles.chevronPill}>
          <Ionicons name="chevron-forward" size={sizes.iconSm} color={colors.white} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.navy,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    ...shadows.soft,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: sizes.touchTarget,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderWidth: sizes.borderThin,
    borderColor: colors.whiteTrack,
  },
  userCardActive: { borderColor: colors.white },
  avatarWrap: { position: "relative" },
  avatar: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: sizes.divider,
    borderColor: colors.whiteTrack,
    alignItems: "center",
    justifyContent: "center",
  },
  statusDot: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: spacing.sm + spacing.xs,
    height: spacing.sm + spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.success,
    borderWidth: sizes.divider,
    borderColor: colors.secondary,
  },
  userText: { flex: 1, minWidth: 0 },
  chevronPill: {
    width: sizes.logoAuth,
    height: sizes.logoAuth,
    borderRadius: radius.full,
    backgroundColor: colors.whiteTrack,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.85 },
});
