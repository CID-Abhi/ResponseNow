import * as Linking from "expo-linking";
import { t } from "@/store/languageStore";
import type { Coords } from "@/types";

export async function openGoogleMapsDirections(coords: Coords): Promise<string | null> {
  const destination = `${coords.latitude},${coords.longitude}`;
  const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;

  try {
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      return t("err.mapsUnsupported");
    }

    await Linking.openURL(url);
    return null;
  } catch {
    return t("err.mapsFailed");
  }
}
