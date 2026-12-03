import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useLocation } from "@/hooks/useLocation";
import { complaintService } from "@/services/complaintService";
import { mediaService, type LocalPhotoAsset } from "@/services/mediaService";
import { t } from "@/store/languageStore";
import type { IncidentCategory } from "@/types";
import {
  validateComplaintDescription,
  validateComplaintTitle,
} from "@/utils/validation";

const MAX_PHOTOS = 3;

interface FieldErrors {
  title?: string;
  description?: string;
}

export function useReportIncident() {
  const router = useRouter();
  const { getCurrentPosition } = useLocation();

  const [category, setCategory] = useState<IncidentCategory>("other");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<LocalPhotoAsset[]>([]);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (fieldErrors.title) setFieldErrors((p) => ({ ...p, title: undefined }));
    if (apiError) setApiError(null);
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    if (fieldErrors.description) setFieldErrors((p) => ({ ...p, description: undefined }));
    if (apiError) setApiError(null);
  };

  const pickPhoto = async () => {
    if (photos.length >= MAX_PHOTOS) return;
    setApiError(null);

    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setApiError(t("err.photoPermission"));
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.8,
      });
      if (result.canceled || result.assets.length === 0) return;

      const asset = result.assets[0];
      setPhotos((prev) => {
        if (prev.length >= MAX_PHOTOS || prev.some((p) => p.uri === asset.uri)) {
          return prev;
        }
        return [...prev, { uri: asset.uri, fileName: asset.fileName, mimeType: asset.mimeType }];
      });
    } catch {
      setApiError(t("err.photoPick"));
    }
  };

  const removePhoto = (uri: string) => {
    setPhotos((prev) => prev.filter((item) => item.uri !== uri));
  };

  const submit = async () => {
    const titleError = validateComplaintTitle(title);
    const descriptionError = validateComplaintDescription(description);
    if (titleError || descriptionError) {
      setFieldErrors({
        title: titleError ?? undefined,
        description: descriptionError ?? undefined,
      });
      return;
    }

    setFieldErrors({});
    setApiError(null);
    setIsSubmitting(true);

    try {
      const coords = await getCurrentPosition(true);
      let mediaUrls: string[] = [];
      if (photos.length > 0) {
        setUploadProgress(0);
        mediaUrls = await mediaService.uploadPhotos(photos, setUploadProgress);
      }

      const created = await complaintService.create({
        title: title.trim(),
        description: description.trim(),
        category,
        coords: coords ?? undefined,
        mediaUrls,
      });

      router.replace({
        pathname: "/complaint/[id]",
        params: { id: created.id, initialComplaint: JSON.stringify(created) },
      });
    } catch (error) {
      setApiError(error instanceof Error ? error.message : t("err.generic"));
    } finally {
      setUploadProgress(null);
      setIsSubmitting(false);
    }
  };

  return {
    category, setCategory, title, description, photos,
    fieldErrors, apiError, uploadProgress, isSubmitting,
    handleTitleChange, handleDescriptionChange, pickPhoto, removePhoto, submit,
  };
}
