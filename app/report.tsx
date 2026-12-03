import React from "react";
import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import {
  AppHeader,
  CategoryChips,
  ErrorBanner,
  PhotoPickerField,
} from "@/components/common";
import { Button, Card, Input, Screen } from "@/components/ui";
import { spacing } from "@/constants/theme";
import { useReportIncident } from "@/hooks/useReportIncident";
import { useT } from "@/hooks/useT";

export default function ReportIncidentScreen() {
  const { t } = useT();
  const {
    category,
    setCategory,
    title,
    description,
    photos,
    fieldErrors,
    apiError,
    uploadProgress,
    isSubmitting,
    handleTitleChange,
    handleDescriptionChange,
    pickPhoto,
    removePhoto,
    submit,
  } = useReportIncident();

  const header = (
    <AppHeader
      variant="plain"
      title={t("report.title")}
      subtitle={t("report.subtitle")}
      showBack
    />
  );

  return (
    <Screen header={header} scroll>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {apiError ? (
          <ErrorBanner message={apiError} onRetry={submit} style={styles.banner} />
        ) : null}

        <Card style={styles.card}>
          <CategoryChips selected={category} onSelect={setCategory} />

          <Input
            label={t("report.titleLabel")}
            placeholder={t("report.titlePlaceholder")}
            maxLength={120}
            value={title}
            onChangeText={handleTitleChange}
            error={fieldErrors.title}
          />

          <Input
            label={t("report.descLabel")}
            placeholder={t("report.descPlaceholder")}
            multiline
            numberOfLines={4}
            maxLength={2000}
            textAlignVertical="top"
            value={description}
            onChangeText={handleDescriptionChange}
            error={fieldErrors.description}
            style={styles.textArea}
          />

          <PhotoPickerField
            photos={photos}
            uploadProgress={uploadProgress}
            disabled={isSubmitting}
            onAddPhoto={pickPhoto}
            onRemovePhoto={removePhoto}
          />

          <Button
            title={
              uploadProgress !== null ? t("report.uploadingBtn") : t("report.submit")
            }
            loading={isSubmitting}
            onPress={submit}
          />
        </Card>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  banner: { marginBottom: spacing.md },
  card: { gap: spacing.md },
  textArea: { minHeight: spacing.xxl * 3 },
});
