import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Button, Text } from "@/components/ui";
import { colors, fontSizes, radius, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";

export interface ErrorBannerProps {
  message: string;
  title?: string;
  onRetry?: () => void;
  retryLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function ErrorBanner({
  message,
  title,
  onRetry,
  retryLabel,
  style,
}: ErrorBannerProps) {
  const { t } = useT();

  return (
    <View style={[styles.container, style]} accessibilityRole="alert">
      <View style={styles.row}>
        <Ionicons
          name="alert-circle-outline"
          size={fontSizes.xl}
          color={colors.danger}
          style={styles.icon}
        />
        <View style={styles.content}>
          <Text variant="label" color={colors.danger}>
            {title ?? t("common.errorTitle")}
          </Text>
          <Text variant="body" color={colors.danger} style={styles.message}>
            {message}
          </Text>
        </View>
      </View>

      {onRetry ? (
        <Button
          title={retryLabel ?? t("common.retry")}
          variant="danger"
          onPress={onRetry}
          fullWidth={false}
          style={styles.retryButton}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.dangerLight,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
  },
  row: { flexDirection: "row", alignItems: "flex-start" },
  icon: { marginRight: spacing.sm, marginTop: spacing.xs },
  content: { flex: 1 },
  message: { marginTop: spacing.xs, fontSize: fontSizes.sm },
  retryButton: { alignSelf: "flex-start", paddingHorizontal: spacing.lg },
});
