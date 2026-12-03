import { Ionicons } from "@expo/vector-icons";
import * as Network from "expo-network";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { colors, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";

export interface ConnectionBannerProps {
  forceOffline?: boolean;
}

export function ConnectionBanner({ forceOffline }: ConnectionBannerProps) {
  const { t } = useT();
  const networkState = Network.useNetworkState();

  const isOffline =
    forceOffline ??
    (networkState.isConnected === false ||
      networkState.isInternetReachable === false);

  if (!isOffline) {
    return null;
  }

  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Ionicons
        name="cloud-offline-outline"
        size={sizes.iconSm}
        color={colors.text}
      />
      <Text variant="caption" weight="semibold" color={colors.text} style={styles.text}>
        {t("common.offline")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.warningLight,
    borderBottomWidth: sizes.borderThin,
    borderBottomColor: colors.warning,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  text: {
    flex: 1,
  },
});
