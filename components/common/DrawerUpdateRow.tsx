import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import * as Haptics from "expo-haptics";
import * as Network from "expo-network";
import React, { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";

type UpdateStatus = "idle" | "checking" | "latest" | "offline";

export function DrawerUpdateRow() {
  const { t } = useT();
  const [status, setStatus] = useState<UpdateStatus>("idle");
  const version = Constants.expoConfig?.version ?? "1.0.0";

  const handleCheckUpdate = async () => {
    if (status === "checking") return;
    void Haptics.selectionAsync();
    setStatus("checking");
    try {
      const state = await Network.getNetworkStateAsync();
      if (state.isConnected === false) {
        setStatus("offline");
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        return;
      }
      setStatus("latest");
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      setStatus("latest");
    }
  };

  const isLatest = status === "latest";
  const isOffline = status === "offline";
  const iconBg = isLatest ? colors.successLight : isOffline ? colors.warningLight : colors.primaryLight;
  const iconColor = isLatest ? colors.success : isOffline ? colors.warning : colors.navy;
  const iconName = isLatest ? "checkmark-circle" : isOffline ? "cloud-offline-outline" : "cloud-download-outline";

  const subtitle =
    status === "checking"
      ? t("drawer.updateChecking")
      : isLatest
        ? t("drawer.updateLatest", { version })
        : isOffline
          ? t("drawer.updateOffline")
          : t("drawer.updateReady", { version });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t("drawer.updateTitle")}
      onPress={() => void handleCheckUpdate()}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        {status === "checking" ? (
          <ActivityIndicator size="small" color={colors.navy} />
        ) : (
          <Ionicons name={iconName} size={sizes.iconMd} color={iconColor} />
        )}
      </View>
      <View style={styles.textWrap}>
        <Text variant="label" weight="bold" color={colors.navy} numberOfLines={1}>
          {t("drawer.updateTitle")}
        </Text>
        <Text variant="caption" color={isLatest ? colors.success : colors.textMuted} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      {status === "idle" ? (
        <View style={styles.actionPill}>
          <Text variant="caption" weight="bold" color={colors.navy}>
            {t("drawer.updateAction")}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: sizes.touchTarget,
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
    gap: spacing.md,
  },
  iconBox: {
    width: sizes.logoAuth,
    height: sizes.logoAuth,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  textWrap: { flex: 1, minWidth: 0 },
  actionPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.78 },
});
