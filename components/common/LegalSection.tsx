import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";

export interface LegalSectionProps {
  index: number;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  body: string;
}

export function LegalSection({ index, icon, title, body }: LegalSectionProps) {
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <Card variant="elevated" style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Ionicons name={icon} size={sizes.iconMd} color={colors.navy} />
        </View>
        <View style={styles.titleWrap}>
          <Text variant="caption" weight="bold" color={colors.textMuted}>
            {numberLabel}
          </Text>
          <Text variant="subtitle" weight="semibold" color={colors.navy}>
            {title}
          </Text>
        </View>
      </View>
      <Text variant="body" color={colors.textSecondary}>
        {body}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  iconBox: {
    width: sizes.touchTarget - spacing.sm,
    height: sizes.touchTarget - spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  titleWrap: {
    flex: 1,
    minWidth: 0,
  },
});
