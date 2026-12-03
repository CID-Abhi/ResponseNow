import { create } from "zustand";
import { translate, type TranslationKey, type TranslationParams } from "@/i18n";
import type { LanguageCode } from "@/types";
import { getStoredLanguage, saveStoredLanguage } from "@/utils/storage";

interface LanguageState {
  language: LanguageCode;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  setLanguage: (language: LanguageCode) => Promise<void>;
}

export const useLanguageStore = create<LanguageState>()((set) => ({
  language: "en",
  isHydrated: false,

  hydrate: async () => {
    try {
      const stored = await getStoredLanguage();
      set({ language: stored ?? "en", isHydrated: true });
    } catch {
      set({ language: "en", isHydrated: true });
    }
  },

  setLanguage: async (language) => {
    set({ language });
    await saveStoredLanguage(language);
  },
}));

export function t(key: TranslationKey, params?: TranslationParams): string {
  return translate(useLanguageStore.getState().language, key, params);
}
