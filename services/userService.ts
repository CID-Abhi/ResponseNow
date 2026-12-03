import { api } from "@/services/api";
import { t } from "@/store/languageStore";
import type {
  ApiResponse,
  EmergencyContact,
  LanguageCode,
  User,
} from "@/types";
import { getApiErrorMessage } from "@/utils/apiError";

export interface UpdateProfileInput {
  fullName: string;
  language: LanguageCode;
  emergencyContacts: EmergencyContact[];
}

export async function updateProfile(input: UpdateProfileInput): Promise<User> {
  try {
    const response = await api.patch<ApiResponse<User>>("/users/me", input);
    if (!response.data.success) {
      throw new Error(response.data.error.message);
    }
    return response.data.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error, t("err.generic")));
  }
}

export const userService = {
  updateMe: updateProfile,
};
