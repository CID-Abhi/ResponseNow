export type UserRole = "citizen" | "officer" | "admin";

export type LanguageCode = "en" | "bn";

export interface EmergencyContact {
  id?: string;
  name: string;
  phone: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  language?: LanguageCode;
  emergencyContacts?: EmergencyContact[];
  avatarUrl?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
