import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/components/ui";
import { colors, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import { ConnectionBanner } from "./ConnectionBanner";
import { Logo } from "./Logo";

export type AppHeaderVariant = "brand" | "plain";

export interface AppHeaderAction {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  accessibilityLabel?: string;
}

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightAction?: AppHeaderAction;
  variant?: AppHeaderVariant;
}

export function AppHeader({
  title,
  subtitle,
  showBack = false,
  onBackPress,
  rightAction,
  variant = "brand",
}: AppHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useT();
  const isBrand = variant === "brand";

  const titleColor = isBrand ? colors.white : colors.text;
  const subtitleColor = isBrand ? colors.border : colors.textMuted;
  const iconColor = isBrand ? colors.white : colors.text;

  return (
    <View>
      <StatusBar style={isBrand ? "light" : "dark"} />
      <View
        style={[
          styles.container,
          isBrand ? styles.brandContainer : styles.plainContainer,
          { paddingTop: insets.top + spacing.sm },
        ]}
      >
        {showBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("common.back")}
            onPress={onBackPress ?? (() => router.back())}
            style={styles.iconButton}
          >
            <Ionicons name="arrow-back" size={sizes.iconLg} color={iconColor} />
          </Pressable>
        ) : isBrand ? (
          <View style={styles.logoWrap}>
            <Logo variant="white" size={sizes.iconXl} />
          </View>
        ) : null}

        <View style={styles.titleWrap}>
          <Text
            variant="subtitle"
            weight="bold"
            color={titleColor}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              variant="caption"
              color={subtitleColor}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {subtitle}
            </Text>
          ) : null}
        </View>

        {rightAction ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightAction.accessibilityLabel}
            onPress={rightAction.onPress}
            style={styles.iconButton}
          >
            <Ionicons
              name={rightAction.icon}
              size={sizes.iconLg}
              color={iconColor}
            />
          </Pressable>
        ) : null}
      </View>

      <ConnectionBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  brandContainer: {
    backgroundColor: colors.navy,
  },
  plainContainer: {
    backgroundColor: colors.surface,
    borderBottomWidth: sizes.borderThin,
    borderBottomColor: colors.border,
  },
  logoWrap: {
    minHeight: sizes.touchTarget,
    justifyContent: "center",
  },
  titleWrap: {
    flex: 1,
    minWidth: 0,
  },
  iconButton: {
    minWidth: sizes.touchTarget,
    minHeight: sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
  },
});
