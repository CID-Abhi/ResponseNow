import type { LanguageCode } from "@/types";
import { bn } from "./bn";
import { en, type TranslationKey } from "./en";

export type { TranslationKey } from "./en";

export type TranslationParams = Record<string, string | number>;

const DICTIONARIES: Record<LanguageCode, Record<TranslationKey, string>> = {
  en,
  bn,
};

export function translate(
  language: LanguageCode,
  key: TranslationKey,
  params?: TranslationParams
): string {
  const template = DICTIONARIES[language][key] ?? en[key];
  if (!params) {
    return template;
  }

  return Object.entries(params).reduce(
    (result, [paramKey, value]) =>
      result.replace(new RegExp(`\\{\\{${paramKey}\\}\\}`, "g"), String(value)),
    template
  );
}
