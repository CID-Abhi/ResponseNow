import React from "react";
import { StyleSheet, View } from "react-native";
import { Badge, Card, Text, type BadgeVariant } from "@/components/ui";
import { colors, radius, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { TranslationKey } from "@/i18n";
import type { ComplaintTimelineEntry, IncidentStatus } from "@/types";

export const INCIDENT_STATUS_CONFIG: Record<
  IncidentStatus,
  { labelKey: TranslationKey; variant: BadgeVariant }
> = {
  submitted: { labelKey: "status.submitted", variant: "info" },
  acknowledged: { labelKey: "status.acknowledged", variant: "warning" },
  in_progress: { labelKey: "status.in_progress", variant: "primary" },
  resolved: { labelKey: "status.resolved", variant: "success" },
  closed: { labelKey: "status.closed", variant: "neutral" },
};

export interface StatusTimelineProps {
  entries: ComplaintTimelineEntry[];
}

export function StatusTimeline({ entries }: StatusTimelineProps) {
  const { t } = useT();

  if (entries.length === 0) {
    return (
      <Card variant="outlined">
        <Text variant="label">{t("complaints.timeline")}</Text>
        <Text variant="body" color={colors.textMuted} style={styles.emptyText}>
          {t("complaints.timelineEmpty")}
        </Text>
      </Card>
    );
  }

  return (
    <Card style={styles.card}>
      <Text variant="label" style={styles.heading}>
        {t("complaints.timeline")}
      </Text>

      {entries.map((entry, index) => {
        const config = INCIDENT_STATUS_CONFIG[entry.status];
        const isLast = index === entries.length - 1;
        const details = entry.message ?? entry.note;

        return (
          <View key={entry.id ?? `${entry.status}-${entry.createdAt}-${index}`} style={styles.row}>
            <View style={styles.rail}>
              <View style={styles.dot} />
              {!isLast ? <View style={styles.line} /> : null}
            </View>

            <View style={[styles.body, !isLast ? styles.bodySpaced : undefined]}>
              <View style={styles.rowHeader}>
                <Badge label={t(config.labelKey)} variant={config.variant} />
                <Text variant="caption">
                  {new Date(entry.createdAt).toLocaleString()}
                </Text>
              </View>
              {details ? <Text variant="body">{details}</Text> : null}
              {entry.actor ? (
                <Text variant="caption">
                  {t("complaints.updatedBy", { actor: entry.actor })}
                </Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.xs },
  heading: { marginBottom: spacing.sm },
  emptyText: { marginTop: spacing.xs },
  row: { flexDirection: "row", alignItems: "stretch" },
  rail: { width: spacing.lg, alignItems: "center" },
  dot: {
    width: spacing.sm + spacing.xs,
    height: spacing.sm + spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    marginTop: spacing.xs,
  },
  line: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  body: { flex: 1, gap: spacing.xs },
  bodySpaced: { paddingBottom: spacing.md },
  rowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
});
