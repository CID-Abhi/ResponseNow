import { api } from "@/services/api";
import type { ApiResponse, Coords, Incident, IncidentCategory } from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export interface CreateComplaintInput {
  title: string;
  description: string;
  category: IncidentCategory;
  coords?: Coords;
  mediaUrls?: string[];
}

type ComplaintListPayload = Incident[] | { items: Incident[] };

export async function createComplaint(
  input: CreateComplaintInput
): Promise<Incident> {
  try {
    const response = await api.post<ApiResponse<Incident>>(
      "/complaints",
      input
    );

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function getMyComplaints(): Promise<Incident[]> {
  try {
    const response = await api.get<ApiResponse<ComplaintListPayload>>(
      "/complaints/my"
    );

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    const payload = response.data.data;
    return Array.isArray(payload) ? payload : payload.items;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function getComplaintById(id: string): Promise<Incident> {
  try {
    const response = await api.get<ApiResponse<Incident>>(
      `/complaints/${id}`
    );

    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }

    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

export const complaintService = {
  create: createComplaint,
  myList: getMyComplaints,
  getById: getComplaintById,
};
