import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/components/ui";
import { colors, radius, shadows, sizes, spacing } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { useT } from "@/hooks/useT";
import { ConnectionBanner } from "./ConnectionBanner";
import { Logo } from "./Logo";

export type AppHeaderVariant = "brand" | "plain";

export interface AppHeaderAction {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  accessibilityLabel?: string;
  badgeCount?: number;
}

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  centerTitle?: boolean;
  showBack?: boolean;
  onBackPress?: () => void;
  onLogoPress?: () => void;
  rightAction?: AppHeaderAction;
  variant?: AppHeaderVariant;
}

export function AppHeader({
  title,
  subtitle,
  centerTitle = false,
  showBack = false,
  onBackPress,
  onLogoPress,
  rightAction,
  variant = "brand",
}: AppHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { sidePadding } = useResponsiveLayout();
  const { t } = useT();
  const isBrand = variant === "brand";

  const titleColor = isBrand ? colors.white : colors.navy;
  const subtitleColor = isBrand ? colors.mutedLight : colors.textMuted;
  const iconColor = isBrand ? colors.white : colors.navy;
  const btnStyle = isBrand ? styles.brandIconBtn : styles.plainIconBtn;

  return (
    <View style={styles.wrapper}>
      <StatusBar style={isBrand ? "light" : "dark"} />
      <View
        style={[
          styles.container,
          isBrand ? styles.brandContainer : styles.plainContainer,
          { paddingTop: insets.top + spacing.sm, paddingHorizontal: sidePadding },
        ]}
      >
        {showBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("common.back")}
            onPress={onBackPress ?? (() => router.back())}
            style={({ pressed }) => [styles.iconBtn, btnStyle, pressed && styles.pressed]}
          >
            <Ionicons name="arrow-back" size={sizes.iconMd} color={iconColor} />
          </Pressable>
        ) : isBrand && onLogoPress ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("common.menu")}
            onPress={onLogoPress}
            style={({ pressed }) => [styles.logoBadge, pressed && styles.pressed]}
          >
            <Logo variant="white" size={sizes.iconLg} />
          </Pressable>
        ) : isBrand ? (
          <View style={styles.logoBadge}>
            <Logo variant="white" size={sizes.iconLg} />
          </View>
        ) : null}

        <View style={[styles.titleWrap, centerTitle && styles.titleCentered]}>
          <Text variant="subtitle" weight="bold" color={titleColor} align={centerTitle ? "center" : "left"} numberOfLines={1} ellipsizeMode="tail">
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" color={subtitleColor} align={centerTitle ? "center" : "left"} numberOfLines={1} ellipsizeMode="tail">
              {subtitle}
            </Text>
          ) : null}
        </View>

        {rightAction ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightAction.accessibilityLabel}
            onPress={rightAction.onPress}
            style={({ pressed }) => [styles.iconBtn, btnStyle, pressed && styles.pressed]}
          >
            <Ionicons name={rightAction.icon} size={sizes.iconMd} color={iconColor} />
            {rightAction.badgeCount && rightAction.badgeCount > 0 ? <View style={styles.badgeDot} /> : null}
          </Pressable>
        ) : centerTitle && (showBack || isBrand) ? (
          <View style={styles.spacer} />
        ) : null}
      </View>
      <ConnectionBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { zIndex: 10 },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: spacing.md,
    gap: spacing.sm,
    ...shadows.soft,
  },
  brandContainer: { backgroundColor: colors.navy },
  plainContainer: { backgroundColor: colors.surface, borderBottomWidth: sizes.borderThin, borderBottomColor: colors.border },
  logoBadge: { width: sizes.touchTarget, height: sizes.touchTarget, borderRadius: radius.md, backgroundColor: colors.secondary, alignItems: "center", justifyContent: "center" },
  titleWrap: { flex: 1, minWidth: 0 },
  titleCentered: { alignItems: "center" },
  spacer: { width: sizes.touchTarget },
  iconBtn: { minWidth: sizes.touchTarget, minHeight: sizes.touchTarget, borderRadius: radius.md, alignItems: "center", justifyContent: "center" },
  badgeDot: { position: "absolute", top: spacing.sm, right: spacing.sm, width: spacing.sm, height: spacing.sm, borderRadius: radius.full, backgroundColor: colors.danger, borderWidth: sizes.borderThin, borderColor: colors.white },
  brandIconBtn: { backgroundColor: colors.secondary },
  plainIconBtn: { backgroundColor: colors.background, borderWidth: sizes.borderThin, borderColor: colors.border },
  pressed: { opacity: 0.78 },
});
