import { api } from "@/services/api";
import type { ApiResponse, Coords, SosCloseReason, SosEvent } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export async function createSos(coords: Coords, note?: string): Promise<SosEvent> {
  try {
    const response = await api.post<ApiResponse<SosEvent>>("/sos", {
      coords,
      note,
    });

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function getSos(sosId: string): Promise<SosEvent> {
  try {
    const response = await api.get<ApiResponse<SosEvent>>(`/sos/${sosId}`);

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function updateSosLocation(
  sosId: string,
  coords: Coords
): Promise<SosEvent> {
  try {
    const response = await api.patch<ApiResponse<SosEvent>>(
      `/sos/${sosId}/location`,
      { coords }
    );

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function closeSos(
  sosId: string,
  reason: SosCloseReason
): Promise<SosEvent> {
  try {
    const response = await api.post<ApiResponse<SosEvent>>(
      `/sos/${sosId}/close`,
      { reason }
    );

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export const sosService = {
  create: createSos,
  get: getSos,
  updateLocation: updateSosLocation,
  close: closeSos,
};
