import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import {
  AppHeader,
  EmergencyContactsField,
  EmptyState,
  ErrorBanner,
} from "@/components/common";
import { Badge, Button, Card, Input, Screen, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useDrawerToggle } from "@/hooks/useDrawerToggle";
import { useProfile } from "@/hooks/useProfile";
import { useT } from "@/hooks/useT";
import type { LanguageCode } from "@/types";

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "bn", label: "বাংলা" },
];

export default function ProfileScreen() {
  const { t } = useT();
  const toggleDrawer = useDrawerToggle();
  const {
    user, fullName, contacts, draftName, draftPhone, language,
    nameError, contactNameError, contactPhoneError,
    apiError, savedNotice, isSaving, isLoggingOut,
    handleFullNameChange, setDraftName, handleDraftPhoneChange,
    addContact, removeContact, changeLanguage, saveProfile, handleLogout,
  } = useProfile();

  const header = (
    <AppHeader variant="brand" title={t("nav.profile")} onLogoPress={toggleDrawer} />
  );

  if (!user) {
    return (
      <Screen header={header}>
        <EmptyState
          title={t("profile.noUserTitle")}
          description={t("profile.noUserDesc")}
          icon="person-outline"
        />
      </Screen>
    );
  }

  return (
    <Screen header={header} scroll contentContainerStyle={styles.content}>
      {apiError ? <ErrorBanner message={apiError} onRetry={saveProfile} /> : null}
      {savedNotice ? <Badge label={savedNotice} variant="success" /> : null}

      <Card style={styles.card}>
        <Text variant="caption" color={colors.textMuted}>{user.email}</Text>
        <Input
          label={t("profile.nameLabel")}
          placeholder={t("profile.namePlaceholder")}
          value={fullName}
          onChangeText={handleFullNameChange}
          error={nameError}
        />

        <Text variant="label">{t("profile.languageLabel")}</Text>
        <View style={styles.langRow}>
          {LANGUAGES.map((item) => {
            const active = item.code === language;
            return (
              <Pressable
                key={item.code}
                onPress={() => void changeLanguage(item.code)}
                style={[styles.langChip, active ? styles.langActive : styles.langIdle]}
              >
                <Text variant="label" color={active ? colors.white : colors.text}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card style={styles.card}>
        <EmergencyContactsField
          contacts={contacts}
          draftName={draftName}
          draftPhone={draftPhone}
          nameError={contactNameError}
          phoneError={contactPhoneError}
          onDraftNameChange={setDraftName}
          onDraftPhoneChange={handleDraftPhoneChange}
          onAddContact={addContact}
          onRemoveContact={removeContact}
        />
      </Card>

      <Button title={t("profile.saveProfile")} loading={isSaving} onPress={saveProfile} />
      <Button
        title={t("auth.signOutButton")}
        variant="secondary"
        loading={isLoggingOut}
        onPress={handleLogout}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  card: { gap: spacing.sm },
  langRow: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.xs },
  langChip: {
    flex: 1,
    minHeight: sizes.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.button,
    borderWidth: sizes.borderThin,
  },
  langActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  langIdle: { backgroundColor: colors.surface, borderColor: colors.border },
});
