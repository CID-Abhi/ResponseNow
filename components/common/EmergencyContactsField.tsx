import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Button, Input, Text } from "@/components/ui";
import { colors, fontSizes, radius, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { EmergencyContact } from "@/types";

export interface EmergencyContactsFieldProps {
  contacts: EmergencyContact[];
  maxContacts?: number;
  draftName: string;
  draftPhone: string;
  nameError?: string;
  phoneError?: string;
  onDraftNameChange: (value: string) => void;
  onDraftPhoneChange: (value: string) => void;
  onAddContact: () => void;
  onRemoveContact: (phone: string) => void;
}

export function EmergencyContactsField({
  contacts,
  maxContacts = 3,
  draftName,
  draftPhone,
  nameError,
  phoneError,
  onDraftNameChange,
  onDraftPhoneChange,
  onAddContact,
  onRemoveContact,
}: EmergencyContactsFieldProps) {
  const { t } = useT();
  const canAdd = contacts.length < maxContacts;

  return (
    <View style={styles.wrapper}>
      <Text variant="label">
        {t("profile.contactsLabel", { count: contacts.length, max: maxContacts })}
      </Text>

      {contacts.map((contact) => (
        <View key={contact.phone} style={styles.contactRow}>
          <View style={styles.contactInfo}>
            <Text variant="label">{contact.name}</Text>
            <Text variant="caption">{contact.phone}</Text>
          </View>
          <Pressable
            accessibilityLabel={t("common.remove")}
            onPress={() => onRemoveContact(contact.phone)}
          >
            <Ionicons name="trash-outline" size={fontSizes.lg} color={colors.danger} />
          </Pressable>
        </View>
      ))}

      {canAdd ? (
        <View style={styles.addSection}>
          <Input
            label={t("profile.contactNameLabel")}
            placeholder={t("profile.contactNamePlaceholder")}
            value={draftName}
            onChangeText={onDraftNameChange}
            error={nameError}
          />
          <Input
            label={t("profile.contactPhoneLabel")}
            placeholder={t("profile.contactPhonePlaceholder")}
            keyboardType="number-pad"
            maxLength={10}
            value={draftPhone}
            onChangeText={onDraftPhoneChange}
            error={phoneError}
          />
          <Button
            title={t("profile.addContact")}
            variant="secondary"
            onPress={onAddContact}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.sm },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  contactInfo: { flex: 1, gap: spacing.xs },
  addSection: { marginTop: spacing.xs },
});
