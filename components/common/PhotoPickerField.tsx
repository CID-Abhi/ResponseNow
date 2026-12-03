import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Button, Text } from "@/components/ui";
import { colors, fontSizes, radius, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { LocalPhotoAsset } from "@/services/mediaService";

export interface PhotoPickerFieldProps {
  photos: LocalPhotoAsset[];
  maxPhotos?: number;
  uploadProgress: number | null;
  disabled?: boolean;
  onAddPhoto: () => void;
  onRemovePhoto: (uri: string) => void;
}

export function PhotoPickerField({
  photos,
  maxPhotos = 3,
  uploadProgress,
  disabled = false,
  onAddPhoto,
  onRemovePhoto,
}: PhotoPickerFieldProps) {
  const { t } = useT();
  const canAddMore = photos.length < maxPhotos;
  const percent =
    uploadProgress !== null ? Math.round(uploadProgress * 100) : null;

  return (
    <View style={styles.wrapper}>
      <Text variant="label">
        {t("report.photosLabel", { count: photos.length, max: maxPhotos })}
      </Text>

      {photos.length > 0 ? (
        <View style={styles.grid}>
          {photos.map((photo) => (
            <View key={photo.uri} style={styles.thumbWrap}>
              <Image source={{ uri: photo.uri }} style={styles.thumb} contentFit="cover" />
              <Pressable
                accessibilityLabel={t("common.remove")}
                disabled={disabled}
                onPress={() => onRemovePhoto(photo.uri)}
                style={styles.removeButton}
              >
                <Ionicons name="close-circle" size={fontSizes.xl} color={colors.danger} />
              </Pressable>
            </View>
          ))}
        </View>
      ) : null}

      {percent !== null ? (
        <View style={styles.progressWrap}>
          <Text variant="caption" color={colors.primary}>
            {t("report.uploading", { percent })}
          </Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${percent}%` }]} />
          </View>
        </View>
      ) : null}

      {canAddMore ? (
        <Button
          title={t("report.addPhoto")}
          variant="secondary"
          disabled={disabled}
          onPress={onAddPhoto}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.sm },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  thumbWrap: {
    width: spacing.xxl * 3,
    height: spacing.xxl * 3,
    borderRadius: radius.md,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
  thumb: { width: "100%", height: "100%" },
  removeButton: {
    position: "absolute",
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: radius.full,
  },
  progressWrap: { gap: spacing.xs },
  progressTrack: {
    height: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: colors.primary },
});
