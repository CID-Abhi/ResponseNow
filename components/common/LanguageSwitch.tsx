import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import type { LanguageCode } from "@/types";

const OPTIONS: { code: LanguageCode; label: string; a11y: string }[] = [
  { code: "en", label: "EN", a11y: "English" },
  { code: "bn", label: "বাং", a11y: "Bengali" },
];

export function LanguageSwitch() {
  const { language, setLanguage } = useT();

  return (
    <View style={styles.container} accessibilityRole="radiogroup">
      {OPTIONS.map((item) => {
        const active = language === item.code;
        return (
          <Pressable
            key={item.code}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
            accessibilityLabel={item.a11y}
            onPress={() => void setLanguage(item.code)}
            style={[styles.segment, active ? styles.segmentActive : undefined]}
          >
            <Text
              variant="label"
              weight={active ? "bold" : "regular"}
              color={active ? colors.white : colors.navy}
              numberOfLines={1}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexShrink: 0,
    borderRadius: radius.input,
    borderWidth: sizes.borderThin,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  segment: {
    minHeight: sizes.touchTarget,
    minWidth: sizes.touchTarget,
    paddingHorizontal: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  segmentActive: {
    backgroundColor: colors.navy,
  },
});
