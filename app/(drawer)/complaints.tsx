import React from "react";
import { FlatList, RefreshControl, StyleSheet } from "react-native";
import {
  AppHeader,
  ComplaintCard,
  EmptyState,
  ErrorBanner,
  LoadingView,
} from "@/components/common";
import { Button, Screen } from "@/components/ui";
import { colors, spacing } from "@/constants/theme";
import { useDrawerToggle } from "@/hooks/useDrawerToggle";
import { useMyComplaints } from "@/hooks/useMyComplaints";
import { useT } from "@/hooks/useT";

export default function ComplaintsScreen() {
  const { t } = useT();
  const toggleDrawer = useDrawerToggle();
  const {
    complaints,
    isLoading,
    isRefreshing,
    error,
    refresh,
    retry,
    openComplaint,
    openReport,
  } = useMyComplaints();

  const header = (
    <AppHeader
      variant="brand"
      title={t("nav.complaints")}
      onLogoPress={toggleDrawer}
    />
  );

  if (isLoading) {
    return (
      <Screen header={header} padded={false}>
        <LoadingView message={t("complaints.loading")} />
      </Screen>
    );
  }

  return (
    <Screen header={header} padded={false}>
      <FlatList
        data={complaints}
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
          error ? (
            <ErrorBanner message={error} onRetry={retry} />
          ) : (
            <Button title={t("complaints.reportNew")} onPress={openReport} />
          )
        }
        ListEmptyComponent={
          error ? null : (
            <EmptyState
              title={t("complaints.emptyTitle")}
              description={t("complaints.emptyDesc")}
              icon="document-text-outline"
              actionLabel={t("home.reportTitle")}
              onAction={openReport}
            />
          )
        }
        renderItem={({ item }) => (
          <ComplaintCard complaint={item} onPress={() => openComplaint(item)} />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  listContent: { flexGrow: 1, padding: spacing.md, gap: spacing.md },
});
