import { useCallback } from "react";
import { translate, type TranslationKey, type TranslationParams } from "@/i18n";
import { useLanguageStore } from "@/store/languageStore";

export function useT() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);

  const t = useCallback(
    (key: TranslationKey, params?: TranslationParams) =>
      translate(language, key, params),
    [language]
  );

  return { t, language, setLanguage };
}
