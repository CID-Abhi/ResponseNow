import * as Linking from "expo-linking";
import { t } from "@/store/languageStore";

export async function dialPhoneNumber(phoneNumber: string): Promise<string | null> {
  const sanitized = phoneNumber.replace(/[^\d+]/g, "");
  if (!sanitized) {
    return t("err.invalidPhone");
  }

  const url = `tel:${sanitized}`;
  try {
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      return t("err.phoneUnsupported", { phone: sanitized });
    }

    await Linking.openURL(url);
    return null;
  } catch {
    return t("err.phoneOpenFailed", { phone: sanitized });
  }
}
