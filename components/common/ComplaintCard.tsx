import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Badge, Card, Text } from "@/components/ui";
import { colors, fontSizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { Incident } from "@/types";
import { INCIDENT_STATUS_CONFIG } from "./StatusTimeline";

export interface ComplaintCardProps {
  complaint: Incident;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function ComplaintCard({ complaint, onPress, style }: ComplaintCardProps) {
  const { t } = useT();
  const status = INCIDENT_STATUS_CONFIG[complaint.status];
  const trackingId = complaint.trackingId ?? complaint.id;

  return (
    <Card onPress={onPress} style={[styles.card, style]}>
      <View style={styles.topRow}>
        <Text variant="caption" color={colors.textMuted}>
          #{trackingId}
        </Text>
        <Badge label={t(status.labelKey)} variant={status.variant} />
      </View>

      <Text variant="subtitle">{complaint.title}</Text>

      <View style={styles.metaRow}>
        <Badge label={t(`cat.${complaint.category}`)} variant="neutral" />
        <Text variant="caption" style={styles.date}>
          {new Date(complaint.createdAt).toLocaleDateString()}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  date: { fontSize: fontSizes.xs },
});
