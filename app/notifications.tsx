import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { AppHeader, EmptyState } from "@/components/common";
import { Button, Card, Screen, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import {
  useNotificationStore,
  type AppNotification,
  type NotificationTone,
} from "@/store/notificationStore";

const TONE_STYLES: Record<NotificationTone, { bg: string; fg: string }> = {
  primary: { bg: colors.primaryLight, fg: colors.navy },
  warning: { bg: colors.warningLight, fg: colors.warning },
  success: { bg: colors.successLight, fg: colors.success },
};

export default function NotificationsScreen() {
  const router = useRouter();
  const { t } = useT();
  const items = useNotificationStore((s) => s.items);
  const markRead = useNotificationStore((s) => s.markRead);
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  const clearAll = useNotificationStore((s) => s.clearAll);

  const unreadCount = items.filter((item) => !item.read).length;
  const subtitle = unreadCount > 0
    ? t("notifications.unreadCount", { count: unreadCount })
    : t("notifications.allCaughtUp");

  const header = (
    <AppHeader
      variant="plain"
      title={t("notifications.title")}
      subtitle={items.length > 0 ? subtitle : undefined}
      showBack
      rightAction={
        unreadCount > 0
          ? {
              icon: "checkmark-done",
              onPress: () => { void Haptics.selectionAsync(); markAllRead(); },
              accessibilityLabel: t("notifications.markAllRead"),
            }
          : undefined
      }
    />
  );

  const handlePressItem = (item: AppNotification) => {
    void Haptics.selectionAsync();
    markRead(item.id);
    if (item.target) router.push(item.target);
  };

  return (
    <Screen header={header} padded={false}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            icon="notifications-off-outline"
            title={t("notifications.emptyTitle")}
            description={t("notifications.emptyDesc")}
          />
        }
        ListFooterComponent={
          items.length > 0 ? (
            <Button title={t("notifications.clearAll")} variant="secondary" onPress={clearAll} />
          ) : null
        }
        renderItem={({ item }) => {
          const palette = TONE_STYLES[item.tone];
          return (
            <Card
              variant={item.read ? "outlined" : "elevated"}
              onPress={() => handlePressItem(item)}
              style={!item.read ? styles.unreadCard : undefined}
            >
              <View style={styles.row}>
                <View style={[styles.iconBox, { backgroundColor: palette.bg }]}>
                  <Ionicons name={item.icon} size={sizes.iconMd} color={palette.fg} />
                </View>
                <View style={styles.body}>
                  <View style={styles.topRow}>
                    <Text variant="label" weight="bold" style={styles.title} numberOfLines={1}>
                      {t(item.titleKey)}
                    </Text>
                    {!item.read ? <View style={styles.unreadDot} /> : null}
                  </View>
                  <Text variant="caption" color={colors.textSecondary}>
                    {t(item.bodyKey)}
                  </Text>
                  <Text variant="caption" color={colors.textMuted}>
                    {t(item.timeKey)}
                  </Text>
                </View>
              </View>
            </Card>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  listContent: { flexGrow: 1, padding: spacing.md, gap: spacing.sm, paddingBottom: spacing.xl },
  unreadCard: { borderWidth: sizes.borderThin, borderColor: colors.navy },
  row: { flexDirection: "row", alignItems: "flex-start", gap: spacing.md },
  iconBox: { width: sizes.touchTarget, height: sizes.touchTarget, borderRadius: radius.md, alignItems: "center", justifyContent: "center" },
  body: { flex: 1, minWidth: 0, gap: spacing.xs },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  title: { flex: 1 },
  unreadDot: { width: spacing.sm, height: spacing.sm, borderRadius: radius.full, backgroundColor: colors.danger },
});
