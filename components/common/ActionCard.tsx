import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Card, Text } from "@/components/ui";
import { colors, fontSizes, radius, spacing } from "@/constants/theme";

export type ActionCardTone = "primary" | "info" | "danger";

export interface ActionCardProps {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  tone?: ActionCardTone;
  style?: StyleProp<ViewStyle>;
}

interface TonePalette {
  backgroundColor: string;
  iconColor: string;
}

const TONE_PALETTES: Record<ActionCardTone, TonePalette> = {
  primary: {
    backgroundColor: colors.primaryLight,
    iconColor: colors.primary,
  },
  info: {
    backgroundColor: colors.infoLight,
    iconColor: colors.info,
  },
  danger: {
    backgroundColor: colors.dangerLight,
    iconColor: colors.danger,
  },
};

export function ActionCard({
  title,
  description,
  icon,
  onPress,
  tone = "primary",
  style,
}: ActionCardProps) {
  const palette = TONE_PALETTES[tone];

  return (
    <Card onPress={onPress} style={style}>
      <View style={styles.row}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: palette.backgroundColor },
          ]}
        >
          <Ionicons name={icon} size={fontSizes.xl} color={palette.iconColor} />
        </View>

        <View style={styles.textWrap}>
          <Text variant="subtitle">{title}</Text>
          <Text variant="body" color={colors.textMuted} style={styles.description}>
            {description}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={fontSizes.lg}
          color={colors.textMuted}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  iconBox: {
    width: spacing.xxl + spacing.md,
    height: spacing.xxl + spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  textWrap: {
    flex: 1,
  },
  description: {
    fontSize: fontSizes.sm,
    marginTop: spacing.xs,
  },
});
