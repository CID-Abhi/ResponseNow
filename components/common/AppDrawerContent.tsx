import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { DrawerContentScrollView, type DrawerContentComponentProps } from "expo-router/drawer";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { TranslationKey } from "@/i18n";
import { useAuthStore } from "@/store/authStore";
import { dialPhoneNumber } from "@/utils/phone";
import { DrawerHeader } from "./DrawerHeader";
import { DrawerMenuItem } from "./DrawerMenuItem";
import { DrawerUpdateRow } from "./DrawerUpdateRow";

type IconName = keyof typeof Ionicons.glyphMap;
type NavMeta = { labelKey: TranslationKey; active: IconName; inactive: IconName };

const ITEM_META: Record<string, NavMeta> = {
  index: { labelKey: "nav.home", active: "home", inactive: "home-outline" },
  complaints: { labelKey: "nav.complaints", active: "document-text", inactive: "document-text-outline" },
  stations: { labelKey: "nav.stations", active: "location", inactive: "location-outline" },
  helplines: { labelKey: "nav.helplines", active: "call", inactive: "call-outline" },
  safety: { labelKey: "nav.safety", active: "shield-checkmark", inactive: "shield-checkmark-outline" },
};

export function AppDrawerContent(props: DrawerContentComponentProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useT();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const { state, navigation } = props;
  const activeRoute = state.routes[state.index]?.name;

  const pushRoute = (href: "/report" | "/(auth)/terms" | "/(auth)/privacy") => {
    void Haptics.selectionAsync();
    navigation.closeDrawer();
    router.push(href);
  };

  return (
    <View style={styles.root}>
      <DrawerHeader
        user={user}
        active={activeRoute === "profile"}
        onProfilePress={() => { void Haptics.selectionAsync(); navigation.navigate("profile"); }}
      />

      <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {state.routes.map((route, index) => {
          const meta = ITEM_META[route.name];
          if (!meta) return null;
          const focused = state.index === index;
          return (
            <DrawerMenuItem
              key={route.key}
              label={t(meta.labelKey)}
              icon={focused ? meta.active : meta.inactive}
              active={focused}
              onPress={() => { void Haptics.selectionAsync(); navigation.navigate(route.name); }}
            />
          );
        })}

        <DrawerMenuItem label={t("home.reportTitle")} icon="add-circle-outline" onPress={() => pushRoute("/report")} />
        <DrawerMenuItem
          label={t("drawer.call112")}
          icon="call"
          tone="danger"
          badgeText={t("drawer.call112Badge")}
          onPress={() => { void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); navigation.closeDrawer(); void dialPhoneNumber("112"); }}
        />
        <DrawerMenuItem label={t("auth.termsTitle")} icon="document-text-outline" onPress={() => pushRoute("/(auth)/terms")} />
        <DrawerMenuItem label={t("auth.privacyTitle")} icon="lock-closed-outline" onPress={() => pushRoute("/(auth)/privacy")} />
      </DrawerContentScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <DrawerUpdateRow />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("auth.signOutButton")}
          onPress={() => { void Haptics.selectionAsync(); void logout(); }}
          style={({ pressed }) => [styles.signOutBtn, pressed && styles.pressed]}
        >
          <Ionicons name="log-out-outline" size={sizes.iconMd} color={colors.danger} />
          <Text variant="label" weight="bold" color={colors.danger}>
            {t("auth.signOutButton")}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  scrollContent: { padding: spacing.md, gap: spacing.xs },
  footer: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: sizes.borderThin,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    minHeight: sizes.touchTarget,
    borderRadius: radius.lg,
    backgroundColor: colors.dangerLight,
    gap: spacing.sm,
  },
  pressed: { opacity: 0.78 },
});
