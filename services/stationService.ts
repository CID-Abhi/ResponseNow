import { api } from "@/services/api";
import type { ApiResponse, Coords, Station } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

type StationListPayload = Station[] | { items: Station[] };

function sortByDistance(stations: Station[]): Station[] {
  return [...stations].sort((a, b) => {
    const distA = typeof a.distanceKm === "number" ? a.distanceKm : Number.POSITIVE_INFINITY;
    const distB = typeof b.distanceKm === "number" ? b.distanceKm : Number.POSITIVE_INFINITY;
    return distA - distB;
  });
}

export async function getNearbyStations(coords: Coords): Promise<Station[]> {
  try {
    const response = await api.get<ApiResponse<StationListPayload>>(
      "/stations/nearby",
      {
        params: {
          lat: coords.latitude,
          lng: coords.longitude,
        },
      }
    );

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    const payload = response.data.data;
    const list = Array.isArray(payload) ? payload : payload.items;
    return sortByDistance(list);
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export const stationService = {
  getNearby: getNearbyStations,
};
