import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import type { BottomTabBarProps } from "expo-router/tabs";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/components/ui";
import { colors, radius, shadows, sizes, spacing } from "@/constants/theme";

type IconName = keyof typeof Ionicons.glyphMap;

const TAB_ICONS: Record<string, { active: IconName; inactive: IconName }> = {
  index: { active: "home", inactive: "home-outline" },
  complaints: { active: "document-text", inactive: "document-text-outline" },
  stations: { active: "location", inactive: "location-outline" },
  profile: { active: "person", inactive: "person-outline" },
};

export interface AppTabBarProps extends BottomTabBarProps {
  badgeRoutes?: Partial<Record<string, boolean>>;
}

export function AppTabBar({
  state,
  descriptors,
  navigation,
  badgeRoutes,
}: AppTabBarProps) {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, spacing.sm);

  return (
    <View style={[styles.container, { paddingBottom: bottomPad }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const iconPair = TAB_ICONS[route.name] ?? TAB_ICONS.index;
        const tint = isFocused ? colors.navy : colors.textMuted;
        const label =
          typeof options.tabBarLabel === "string"
            ? options.tabBarLabel
            : (options.title ?? route.name);
        const showDot =
          Boolean(badgeRoutes?.[route.name]) ||
          options.tabBarBadge !== undefined;

        const handlePress = () => {
          void Haptics.selectionAsync();
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isFocused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
            onPress={handlePress}
            style={styles.tabButton}
          >
            <View style={styles.iconWrap}>
              <Ionicons
                name={isFocused ? iconPair.active : iconPair.inactive}
                size={sizes.iconLg}
                color={tint}
              />
              {showDot ? <View style={styles.dot} /> : null}
            </View>
            <Text
              variant="caption"
              weight={isFocused ? "bold" : "regular"}
              color={tint}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.85}
              ellipsizeMode="tail"
              align="center"
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderTopWidth: sizes.borderThin,
    borderTopColor: colors.border,
    paddingTop: spacing.xs,
    ...shadows.top,
  },
  tabButton: {
    flex: 1,
    minWidth: 0,
    minHeight: sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xs,
    gap: spacing.xs,
  },
  iconWrap: {
    position: "relative",
  },
  dot: {
    position: "absolute",
    top: -spacing.xs / 2,
    right: -spacing.xs,
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.danger,
  },
});
