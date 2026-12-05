import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import {
  AppHeader,
  EmptyState,
  ErrorBanner,
  LoadingView,
  StationCard,
} from "@/components/common";
import { Badge, Button, Card, Screen, Text } from "@/components/ui";
import { SOS_STATUS_DISPLAY } from "@/constants/sosStatus";
import { colors, spacing } from "@/constants/theme";
import { useActiveSos } from "@/hooks/useActiveSos";
import { useT } from "@/hooks/useT";

export default function SosActiveScreen() {
  const router = useRouter();
  const { t } = useT();
  const { sosId, initialSos } = useLocalSearchParams<{
    sosId?: string;
    initialSos?: string;
  }>();
  const resolvedId = typeof sosId === "string" ? sosId : "";
  const resolvedInitial = typeof initialSos === "string" ? initialSos : undefined;

  const {
    sos,
    isLoading,
    closingReason,
    error,
    permissionDenied,
    locationError,
    lastSyncedAt,
    pollStatus,
    closeActiveSos,
    callStation,
    callEmergency112,
  } = useActiveSos(resolvedId, resolvedInitial);

  const header = (
    <AppHeader variant="plain" title={t("sos.activeTitle")} showBack />
  );

  if (isLoading) {
    return (
      <Screen header={header} padded={false}>
        <LoadingView message={t("sos.activating")} />
      </Screen>
    );
  }

  if (!resolvedId || !sos) {
    return (
      <Screen header={header}>
        <EmptyState
          title={t("sos.notFoundTitle")}
          description={error ?? t("sos.notFoundDesc")}
          icon="warning-outline"
          actionLabel={t("common.backToHome")}
          onAction={() => router.replace("/(drawer)")}
        />
        <Button title={t("common.call112")} variant="danger" onPress={callEmergency112} />
      </Screen>
    );
  }

  const statusInfo = SOS_STATUS_DISPLAY[sos.status];
  const isClosing = closingReason !== null;

  return (
    <Screen header={header} scroll contentContainerStyle={styles.content}>
      {error ? <ErrorBanner message={error} onRetry={pollStatus} /> : null}

      {permissionDenied && locationError ? (
        <ErrorBanner
          title={t("sos.locationNeeded")}
          message={locationError}
          onRetry={callEmergency112}
          retryLabel={t("common.call112")}
        />
      ) : null}

      <Card style={styles.card}>
        <Badge label={t(statusInfo.labelKey)} variant={statusInfo.variant} />
        <Text variant="body">{t(statusInfo.descriptionKey)}</Text>
        <Text variant="caption">
          {lastSyncedAt
            ? t("sos.lastShared", { time: lastSyncedAt })
            : t("sos.sharingLive")}
        </Text>
      </Card>

      {sos.station ? (
        <StationCard station={sos.station} isNearest onCall={callStation} />
      ) : (
        <Card variant="outlined" style={styles.card}>
          <Text variant="label">{t("stations.nearestStation")}</Text>
          <Text variant="body" color={colors.textMuted}>
            {t("sos.assigningStation")}
          </Text>
        </Card>
      )}

      <View style={styles.actions}>
        <Button
          title={t("sos.imSafe")}
          variant="primary"
          loading={closingReason === "safe"}
          disabled={isClosing}
          onPress={() => closeActiveSos("safe")}
        />
        <Button
          title={t("sos.falseAlarm")}
          variant="secondary"
          loading={closingReason === "false_alarm"}
          disabled={isClosing}
          onPress={() => closeActiveSos("false_alarm")}
        />
        <Button title={t("common.call112")} variant="danger" onPress={callEmergency112} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  card: { gap: spacing.sm },
  actions: { gap: spacing.md },
});
