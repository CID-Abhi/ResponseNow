import React from "react";
import { FlatList, RefreshControl, StyleSheet } from "react-native";
import {
  AppHeader,
  EmptyState,
  ErrorBanner,
  LoadingView,
  StationCard,
} from "@/components/common";
import { Button, Screen } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";
import { useNearbyStations } from "@/hooks/useNearbyStations";
import { useT } from "@/hooks/useT";

const TAB_EDGES = ["left", "right"] as const;

export default function StationsScreen() {
  const { t } = useT();
  const {
    stations,
    isLoading,
    isRefreshing,
    permissionDenied,
    error,
    refresh,
    retry,
    callStation,
    openDirections,
    callEmergency112,
  } = useNearbyStations();

  const header = <AppHeader variant="brand" title={t("nav.stations")} />;

  if (isLoading) {
    return (
      <Screen header={header} edges={[...TAB_EDGES]} padded={false}>
        <LoadingView message={t("stations.loading")} />
      </Screen>
    );
  }

  if (permissionDenied) {
    return (
      <Screen
        header={header}
        edges={[...TAB_EDGES]}
        contentContainerStyle={styles.fallback}
      >
        <EmptyState
          title={t("stations.deniedTitle")}
          description={error ?? t("stations.deniedDesc")}
          icon="location-outline"
          actionLabel={t("common.tryAgain")}
          onAction={retry}
        />
        <Button
          title={t("common.call112")}
          variant="danger"
          onPress={callEmergency112}
        />
      </Screen>
    );
  }

  return (
    <Screen header={header} edges={[...TAB_EDGES]} padded={false}>
      <FlatList
        data={stations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListHeaderComponent={
          error ? <ErrorBanner message={error} onRetry={retry} /> : null
        }
        ListEmptyComponent={
          error ? null : (
            <EmptyState
              title={t("stations.emptyTitle")}
              description={t("stations.emptyDesc")}
              icon="location-outline"
              actionLabel={t("common.refresh")}
              onAction={retry}
            />
          )
        }
        renderItem={({ item, index }) => (
          <StationCard
            station={item}
            isNearest={index === 0}
            onCall={() => callStation(item)}
            onDirections={() => openDirections(item)}
          />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  fallback: { justifyContent: "center", gap: spacing.md },
  listContent: { flexGrow: 1, padding: spacing.md, gap: spacing.md },
});
