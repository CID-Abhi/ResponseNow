import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Button, Text } from "@/components/ui";
import { colors, fontSizes, radius, spacing } from "@/constants/theme";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function EmptyState({
  title,
  description,
  icon = "folder-open-outline",
  actionLabel,
  onAction,
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={fontSizes.xxl} color={colors.primary} />
      </View>

      <Text variant="subtitle" align="center" style={styles.title}>
        {title}
      </Text>

      {description ? (
        <Text
          variant="body"
          color={colors.textMuted}
          align="center"
          style={styles.description}
        >
          {description}
        </Text>
      ) : null}

      {actionLabel && onAction ? (
        <Button
          title={actionLabel}
          variant="secondary"
          onPress={onAction}
          fullWidth={false}
          style={styles.actionButton}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  iconCircle: {
    width: spacing.xxl * 2,
    height: spacing.xxl * 2,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: fontSizes.sm,
    marginBottom: spacing.lg,
  },
  actionButton: {
    paddingHorizontal: spacing.xl,
  },
});
