import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { colors, radius, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { TranslationKey } from "@/i18n";
import type { IncidentCategory } from "@/types";

export interface CategoryChipsProps {
  selected: IncidentCategory;
  onSelect: (category: IncidentCategory) => void;
}

const CATEGORIES: { value: IncidentCategory; labelKey: TranslationKey }[] = [
  { value: "theft", labelKey: "cat.theft" },
  { value: "assault", labelKey: "cat.assault" },
  { value: "harassment", labelKey: "cat.harassment" },
  { value: "traffic", labelKey: "cat.traffic" },
  { value: "cyber", labelKey: "cat.cyber" },
  { value: "missing", labelKey: "cat.missing" },
  { value: "other", labelKey: "cat.other" },
];

export function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  const { t } = useT();

  return (
    <View style={styles.wrapper}>
      <Text variant="label">{t("report.category")}</Text>
      <View style={styles.row}>
        {CATEGORIES.map((item) => {
          const isSelected = item.value === selected;
          return (
            <Pressable
              key={item.value}
              onPress={() => onSelect(item.value)}
              style={[styles.chip, isSelected ? styles.chipSelected : styles.chipIdle]}
            >
              <Text
                variant="caption"
                color={isSelected ? colors.white : colors.text}
                style={styles.chipText}
              >
                {t(item.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.sm },
  row: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipIdle: { backgroundColor: colors.surface, borderColor: colors.border },
  chipText: { fontWeight: "700" },
});
