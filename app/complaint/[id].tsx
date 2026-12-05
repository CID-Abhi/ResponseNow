import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
  AppHeader,
  EmptyState,
  ErrorBanner,
  INCIDENT_STATUS_CONFIG,
  LoadingView,
  StationCard,
  StatusTimeline,
} from "@/components/common";
import { Badge, Button, Card, Screen, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useComplaintDetail } from "@/hooks/useComplaintDetail";
import { useT } from "@/hooks/useT";

export default function ComplaintDetailScreen() {
  const router = useRouter();
  const { t } = useT();
  const { id, initialComplaint } = useLocalSearchParams<{
    id?: string;
    initialComplaint?: string;
  }>();
  const resolvedId = typeof id === "string" ? id : "";
  const resolvedInitial =
    typeof initialComplaint === "string" ? initialComplaint : undefined;

  const { complaint, isLoading, error, reload, callStation } =
    useComplaintDetail(resolvedId, resolvedInitial);

  const trackingId = complaint ? (complaint.trackingId ?? complaint.id) : resolvedId;
  const header = (
    <AppHeader
      variant="plain"
      title={t("complaints.detailTitle")}
      subtitle={trackingId ? `#${trackingId}` : undefined}
      showBack
    />
  );

  if (isLoading) {
    return (
      <Screen header={header} padded={false}>
        <LoadingView message={t("complaints.detailLoading")} />
      </Screen>
    );
  }

  if (!resolvedId || !complaint) {
    return (
      <Screen header={header}>
        <EmptyState
          title={t("complaints.notFoundTitle")}
          description={error ?? t("complaints.notFoundDesc")}
          icon="document-text-outline"
          actionLabel={t("complaints.backToList")}
          onAction={() => router.replace("/(drawer)/complaints")}
        />
      </Screen>
    );
  }

  const status = INCIDENT_STATUS_CONFIG[complaint.status];

  return (
    <Screen header={header} scroll contentContainerStyle={styles.content}>
      {error ? <ErrorBanner message={error} onRetry={reload} /> : null}

      <Card style={styles.card}>
        <View style={styles.row}>
          <Text variant="label" color={colors.textMuted}>
            #{trackingId}
          </Text>
          <Badge label={t(status.labelKey)} variant={status.variant} />
        </View>
        <Text variant="title">{complaint.title}</Text>
        <Badge label={t(`cat.${complaint.category}`)} variant="neutral" />
        <Text variant="body">{complaint.description}</Text>
        {complaint.address ? (
          <Text variant="caption">
            {t("complaints.address", { address: complaint.address })}
          </Text>
        ) : null}
        {complaint.coords ? (
          <Text variant="caption">
            {t("complaints.coords", {
              lat: complaint.coords.latitude.toFixed(5),
              lng: complaint.coords.longitude.toFixed(5),
            })}
          </Text>
        ) : null}
        <Text variant="caption">
          {t("complaints.submittedAt", {
            date: new Date(complaint.createdAt).toLocaleString(),
          })}
        </Text>
      </Card>

      {complaint.station ? (
        <StationCard station={complaint.station} onCall={callStation} />
      ) : null}

      {complaint.mediaUrls && complaint.mediaUrls.length > 0 ? (
        <Card style={styles.card}>
          <Text variant="label">{t("complaints.photos")}</Text>
          <View style={styles.mediaGrid}>
            {complaint.mediaUrls.map((url) => (
              <Image
                key={url}
                source={{ uri: url }}
                style={styles.photo}
                contentFit="cover"
              />
            ))}
          </View>
        </Card>
      ) : null}

      <StatusTimeline entries={complaint.timeline ?? []} />

      <Button
        title={t("complaints.backToList")}
        variant="secondary"
        onPress={() => router.replace("/(drawer)/complaints")}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  card: { gap: spacing.sm },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },
  mediaGrid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  photo: {
    width: spacing.xxl * 2 + spacing.md,
    height: spacing.xxl * 2 + spacing.md,
    borderRadius: radius.md,
    borderWidth: sizes.borderThin,
    borderColor: colors.border,
  },
});
