import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import {
  AppHeader,
  ErrorBanner,
  HomeActionTile,
  LoadingView,
  SosButton,
} from "@/components/common";
import { Screen, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useDrawerToggle } from "@/hooks/useDrawerToggle";
import { useHomeActions } from "@/hooks/useHomeActions";
import { useSosTrigger } from "@/hooks/useSosTrigger";
import { useT } from "@/hooks/useT";
import { useAuthStore } from "@/store/authStore";
import { useNotificationStore } from "@/store/notificationStore";

export default function HomeScreen() {
  const router = useRouter();
  const { t } = useT();
  const toggleDrawer = useDrawerToggle();
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const user = useAuthStore((state) => state.user);
  const unreadCount = useNotificationStore((s) => s.items.filter((item) => !item.read).length);
  const { callError, isCalling, openReport, openStations, openComplaints, callEmergency112 } = useHomeActions();
  const { isTriggering, sosError, triggerSos } = useSosTrigger();

  const header = (
    <AppHeader
      variant="brand"
      title={t("nav.home")}
      centerTitle
      onLogoPress={toggleDrawer}
      rightAction={{
        icon: "notifications-outline",
        onPress: () => { void Haptics.selectionAsync(); router.push("/notifications"); },
        accessibilityLabel: t("notifications.title"),
        badgeCount: unreadCount,
      }}
    />
  );

  if (!isHydrated) {
    return (
      <Screen header={header} padded={false}>
        <LoadingView message={t("home.loading")} />
      </Screen>
    );
  }

  const activeError = sosError ?? callError;
  const firstName = user?.fullName?.trim().split(/\s+/)[0] ?? t("profile.title");

  return (
    <Screen header={header} scroll contentContainerStyle={styles.content}>
      {activeError ? (
        <ErrorBanner message={activeError} onRetry={callEmergency112} retryLabel={t("common.call112")} />
      ) : null}

      <View style={styles.greetingRow}>
        <Text variant="subtitle" weight="bold" color={colors.navy} numberOfLines={1} style={styles.greeting}>
          {t("home.greeting", { name: firstName })}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => { void Haptics.selectionAsync(); router.push("/(drawer)/safety"); }}
          style={styles.statusPill}
        >
          <View style={styles.statusDot} />
          <Text variant="caption" weight="bold" color={colors.success}>
            {t("home.statusReady")}
          </Text>
        </Pressable>
      </View>

      <SosButton onTrigger={triggerSos} loading={isTriggering} />

      <Text variant="label" color={colors.textMuted} style={styles.sectionLabel}>
        {t("home.actionsHeading")}
      </Text>

      <View style={styles.grid}>
        <HomeActionTile
          index={0}
          title={t("home.reportTitle")}
          subtitle={t("home.reportShort")}
          icon="document-text-outline"
          onPress={openReport}
        />
        <HomeActionTile
          index={1}
          title={t("nav.stations")}
          subtitle={t("home.stationsShort")}
          icon="location-outline"
          onPress={openStations}
        />
        <HomeActionTile
          index={2}
          title={t("nav.complaints")}
          subtitle={t("home.complaintsShort")}
          icon="folder-open-outline"
          onPress={openComplaints}
        />
        <HomeActionTile
          index={3}
          title={t("common.call112")}
          subtitle={t("home.call112Short")}
          icon="call"
          tone="danger"
          loading={isCalling}
          onPress={callEmergency112}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, paddingBottom: spacing.xl },
  greetingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  greeting: { flex: 1, minWidth: 0 },
  statusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.successLight,
  },
  statusDot: { width: sizes.iconSm / 2, height: sizes.iconSm / 2, borderRadius: radius.full, backgroundColor: colors.success },
  sectionLabel: { textTransform: "uppercase", letterSpacing: 0.6 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
});
