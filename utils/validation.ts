import { z } from "zod";
import { t } from "@/store/languageStore";

const OTP_REGEX = /^\d{6}$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function getEmailSchema() {
  return z
    .string()
    .trim()
    .min(1, t("val.emailRequired"))
    .email(t("val.emailInvalid"));
}

export function validateEmail(email: string): string | null {
  const result = getEmailSchema().safeParse(email);
  return result.success ? null : (result.error.issues[0]?.message ?? t("val.emailInvalid"));
}

export function isEmailValid(email: string): boolean {
  return getEmailSchema().safeParse(email).success;
}

export function validateOtp(code: string): string | null {
  const trimmed = code.trim();
  if (!trimmed) return t("val.otpRequired");
  if (!OTP_REGEX.test(trimmed)) return t("val.otpInvalid");
  return null;
}

export function validateComplaintTitle(title: string): string | null {
  const length = title.trim().length;
  if (length < 3 || length > 120) return t("val.titleLength");
  return null;
}

export function validateComplaintDescription(description: string): string | null {
  const length = description.trim().length;
  if (length < 10 || length > 2000) return t("val.descLength");
  return null;
}

export function validateProfileName(name: string): string | null {
  return name.trim().length === 0 ? t("val.nameRequired") : null;
}

export function validateIndianMobile(phone: string): string | null {
  const digits = phone.trim();
  return INDIAN_MOBILE_REGEX.test(digits) ? null : t("val.mobileInvalid");
}
