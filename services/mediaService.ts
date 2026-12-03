import axios from "axios";
import { api } from "@/services/api";
import type { ApiResponse } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export interface LocalPhotoAsset {
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
}

export interface MediaSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  folder?: string;
  uploadUrl?: string;
}

interface CloudinaryUploadResponse {
  secure_url?: string;
  url?: string;
}

interface ReactNativeFilePayload {
  uri: string;
  name: string;
  type: string;
}

export async function getMediaSignature(): Promise<MediaSignature> {
  try {
    const response = await api.get<ApiResponse<MediaSignature>>("/media/signature");
    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }
    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

async function uploadSinglePhoto(
  photo: LocalPhotoAsset,
  sig: MediaSignature,
  onProgress?: (ratio: number) => void
): Promise<string> {
  const filePayload: ReactNativeFilePayload = {
    uri: photo.uri,
    name: photo.fileName ?? `evidence-${Date.now()}.jpg`,
    type: photo.mimeType ?? "image/jpeg",
  };

  const formData = new FormData();
  // React Native FormData expects a { uri, name, type } object, while DOM lib types expect Blob.
  formData.append("file", filePayload as unknown as Blob);
  formData.append("api_key", sig.apiKey);
  formData.append("timestamp", String(sig.timestamp));
  formData.append("signature", sig.signature);
  if (sig.folder) {
    formData.append("folder", sig.folder);
  }

  const uploadUrl =
    sig.uploadUrl ?? `https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`;

  try {
    const response = await axios.post<CloudinaryUploadResponse>(
      uploadUrl,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (event) => {
          if (event.total && event.total > 0) {
            onProgress?.(Math.min(1, event.loaded / event.total));
          }
        },
      }
    );

    const url = response.data.secure_url ?? response.data.url?.replace(/^http:/, "https:");
    if (!url) {
      throw new Error(getApiErrorMessage(new Error()));
    }
    return url;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function uploadPhotos(
  photos: LocalPhotoAsset[],
  onProgress?: (overallProgress: number) => void
): Promise<string[]> {
  if (photos.length === 0) {
    return [];
  }

  const signature = await getMediaSignature();
  const urls: string[] = [];

  for (let index = 0; index < photos.length; index += 1) {
    const uploadedUrl = await uploadSinglePhoto(
      photos[index],
      signature,
      (fileProgress) => {
        onProgress?.((index + fileProgress) / photos.length);
      }
    );
    urls.push(uploadedUrl);
    onProgress?.((index + 1) / photos.length);
  }

  return urls;
}

export const mediaService = {
  getSignature: getMediaSignature,
  uploadPhotos,
};
