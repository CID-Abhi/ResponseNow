import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Text } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";

export interface LoadingViewProps {
  message?: string;
  fullScreen?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function LoadingView({
  message,
  fullScreen = true,
  style,
}: LoadingViewProps) {
  const { t } = useT();
  const label = message ?? t("common.loading");

  return (
    <View
      style={[
        styles.container,
        fullScreen ? styles.fullScreen : styles.inline,
        style,
      ]}
      accessibilityRole="progressbar"
    >
      <ActivityIndicator size="large" color={colors.primary} />
      {label ? (
        <Text variant="body" color={colors.textMuted} style={styles.message}>
          {label}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center", padding: spacing.xl },
  fullScreen: { flex: 1, backgroundColor: colors.background },
  inline: { paddingVertical: spacing.xxl },
  message: { marginTop: spacing.md },
});
