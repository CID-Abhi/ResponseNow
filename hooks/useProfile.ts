import { useState } from "react";
import { userService } from "@/services/userService";
import { useAuthStore } from "@/store/authStore";
import { useLanguageStore } from "@/store/languageStore";
import { useT } from "@/hooks/useT";
import type { EmergencyContact, LanguageCode } from "@/types";
import {
  validateIndianMobile,
  validateProfileName,
} from "@/utils/validation";

const MAX_CONTACTS = 3;

export function useProfile() {
  const { t, language, setLanguage } = useT();
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const logout = useAuthStore((state) => state.logout);

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [contacts, setContacts] = useState<EmergencyContact[]>(
    user?.emergencyContacts ?? []
  );
  const [draftName, setDraftName] = useState("");
  const [draftPhone, setDraftPhone] = useState("");
  const [nameError, setNameError] = useState<string | undefined>();
  const [contactNameError, setContactNameError] = useState<string | undefined>();
  const [contactPhoneError, setContactPhoneError] = useState<string | undefined>();
  const [apiError, setApiError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleFullNameChange = (value: string) => {
    setFullName(value);
    if (nameError) setNameError(undefined);
    if (savedNotice) setSavedNotice(null);
  };

  const handleDraftPhoneChange = (value: string) => {
    setDraftPhone(value.replace(/\D/g, "").slice(0, 10));
    if (contactPhoneError) setContactPhoneError(undefined);
  };

  const addContact = () => {
    setApiError(null);
    setSavedNotice(null);
    if (contacts.length >= MAX_CONTACTS) {
      setApiError(t("val.maxContacts"));
      return;
    }

    const trimmedName = draftName.trim();
    const phoneErr = validateIndianMobile(draftPhone);
    if (!trimmedName || phoneErr) {
      setContactNameError(trimmedName ? undefined : t("val.contactNameRequired"));
      setContactPhoneError(phoneErr ?? undefined);
      return;
    }

    if (contacts.some((c) => c.phone === draftPhone)) {
      setContactPhoneError(t("val.duplicateContact"));
      return;
    }

    setContacts((prev) => [...prev, { name: trimmedName, phone: draftPhone }]);
    setDraftName("");
    setDraftPhone("");
    setContactNameError(undefined);
    setContactPhoneError(undefined);
  };

  const removeContact = (phone: string) => {
    setSavedNotice(null);
    setContacts((prev) => prev.filter((c) => c.phone !== phone));
  };

  const changeLanguage = async (nextLanguage: LanguageCode) => {
    setSavedNotice(null);
    await setLanguage(nextLanguage);
  };

  const saveProfile = async () => {
    const err = validateProfileName(fullName);
    if (err) {
      setNameError(err);
      return;
    }

    setIsSaving(true);
    setApiError(null);
    setSavedNotice(null);

    try {
      const currentLang = useLanguageStore.getState().language;
      const updated = await userService.updateMe({
        fullName: fullName.trim(),
        language: currentLang,
        emergencyContacts: contacts,
      });
      await updateUser(updated);
      setSavedNotice(t("profile.savedMessage"));
    } catch (error) {
      setApiError(error instanceof Error ? error.message : t("err.generic"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    setApiError(null);
    setIsLoggingOut(true);
    try {
      await logout();
    } catch {
      setApiError(t("err.signOut"));
    } finally {
      setIsLoggingOut(false);
    }
  };

  return {
    user, fullName, contacts, draftName, draftPhone, language,
    nameError, contactNameError, contactPhoneError,
    apiError, savedNotice, isSaving, isLoggingOut,
    handleFullNameChange,
    setDraftName: (val: string) => { setDraftName(val); setContactNameError(undefined); },
    handleDraftPhoneChange, addContact, removeContact,
    changeLanguage, saveProfile, handleLogout,
  };
}
