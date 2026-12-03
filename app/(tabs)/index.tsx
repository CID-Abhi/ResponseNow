import React from "react";
import { StyleSheet } from "react-native";
import {
  ActionCard,
  AppHeader,
  ErrorBanner,
  LoadingView,
  SosButton,
} from "@/components/common";
import { Button, Screen } from "@/components/ui";
import { spacing } from "@/constants/theme";
import { useHomeActions } from "@/hooks/useHomeActions";
import { useSosTrigger } from "@/hooks/useSosTrigger";
import { useT } from "@/hooks/useT";
import { useAuthStore } from "@/store/authStore";

const TAB_EDGES = ["left", "right"] as const;

export default function HomeScreen() {
  const { t } = useT();
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const {
    callError,
    isCalling,
    openReport,
    openStations,
    callEmergency112,
  } = useHomeActions();
  const { isTriggering, sosError, triggerSos } = useSosTrigger();

  const header = (
    <AppHeader
      variant="brand"
      title={t("common.appName")}
      subtitle={t("home.subtitle")}
    />
  );

  if (!isHydrated) {
    return (
      <Screen header={header} edges={[...TAB_EDGES]} padded={false}>
        <LoadingView message={t("home.loading")} />
      </Screen>
    );
  }

  const activeError = sosError ?? callError;

  return (
    <Screen
      header={header}
      edges={[...TAB_EDGES]}
      scroll
      contentContainerStyle={styles.content}
    >
      {activeError ? (
        <ErrorBanner
          message={activeError}
          onRetry={callEmergency112}
          retryLabel={t("common.call112")}
        />
      ) : null}

      <SosButton onTrigger={triggerSos} loading={isTriggering} />

      <ActionCard
        title={t("home.reportTitle")}
        description={t("home.reportDesc")}
        icon="document-text-outline"
        tone="primary"
        onPress={openReport}
      />

      <ActionCard
        title={t("home.stationTitle")}
        description={t("home.stationDesc")}
        icon="location-outline"
        tone="info"
        onPress={openStations}
      />

      <Button
        title={t("common.call112")}
        variant="danger"
        loading={isCalling}
        onPress={callEmergency112}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
});
