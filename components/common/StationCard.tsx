import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Badge, Button, Card, Text } from "@/components/ui";
import { colors, fontSizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { Station } from "@/types";

export interface StationCardProps {
  station: Station;
  isNearest?: boolean;
  onCall?: () => void;
  onDirections?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function StationCard({
  station,
  isNearest = false,
  onCall,
  onDirections,
  style,
}: StationCardProps) {
  const { t } = useT();
  const district = station.district ?? station.jurisdiction;
  const distanceLabel =
    typeof station.distanceKm === "number"
      ? t("stations.distance", { km: station.distanceKm.toFixed(1) })
      : null;

  return (
    <Card style={[styles.card, style]}>
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <Ionicons name="shield-checkmark" size={fontSizes.lg} color={colors.primary} />
          <Text variant="subtitle" style={styles.title}>
            {station.name}
          </Text>
        </View>
        <View style={styles.badges}>
          {isNearest ? <Badge label={t("stations.nearest")} variant="success" /> : null}
          {distanceLabel ? <Badge label={distanceLabel} variant="info" /> : null}
        </View>
      </View>

      {district ? (
        <Text variant="label" color={colors.textSecondary}>
          {district}
        </Text>
      ) : null}

      <Text variant="body" color={colors.textMuted} style={styles.address}>
        {station.address}
      </Text>

      {station.phone ? (
        <Text variant="label" color={colors.primary}>
          {station.phone}
        </Text>
      ) : null}

      {(station.phone && onCall) || onDirections ? (
        <View style={styles.actions}>
          {station.phone && onCall ? (
            <Button
              title={t("stations.call")}
              variant="secondary"
              onPress={onCall}
              fullWidth={false}
              style={styles.actionButton}
            />
          ) : null}
          {onDirections ? (
            <Button
              title={t("stations.directions")}
              variant="primary"
              onPress={onDirections}
              fullWidth={false}
              style={styles.actionButton}
            />
          ) : null}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  titleWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },
  title: { flex: 1 },
  badges: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  address: { fontSize: fontSizes.sm },
  actions: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.xs },
  actionButton: { flex: 1 },
});
