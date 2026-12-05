import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { AppHeader } from "@/components/common";
import { Button, Card, Screen, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useDrawerToggle } from "@/hooks/useDrawerToggle";
import { useT } from "@/hooks/useT";
import type { TranslationKey } from "@/i18n";

type TipItem = {
  icon: keyof typeof Ionicons.glyphMap;
  titleKey: TranslationKey;
  descKey: TranslationKey;
};

const TIPS: TipItem[] = [
  { icon: "radio-button-on", titleKey: "safety.tip1Title", descKey: "safety.tip1Desc" },
  { icon: "camera", titleKey: "safety.tip2Title", descKey: "safety.tip2Desc" },
  { icon: "people", titleKey: "safety.tip3Title", descKey: "safety.tip3Desc" },
  { icon: "call", titleKey: "safety.tip4Title", descKey: "safety.tip4Desc" },
];

export default function SafetyGuideScreen() {
  const router = useRouter();
  const { t } = useT();
  const toggleDrawer = useDrawerToggle();

  const header = (
    <AppHeader variant="brand" title={t("nav.safety")} onLogoPress={toggleDrawer} />
  );

  return (
    <Screen header={header} scroll contentContainerStyle={styles.content}>
      <Text variant="body" color={colors.textMuted}>{t("safety.intro")}</Text>

      {TIPS.map((tip, index) => (
        <Card key={tip.titleKey}>
          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons name={tip.icon} size={sizes.iconMd} color={colors.navy} />
            </View>
            <View style={styles.textWrap}>
              <Text variant="caption" weight="bold" color={colors.textMuted}>
                0{index + 1}
              </Text>
              <Text variant="body" weight="bold">{t(tip.titleKey)}</Text>
              <Text variant="caption" color={colors.textSecondary}>{t(tip.descKey)}</Text>
            </View>
          </View>
        </Card>
      ))}

      <Button title={t("safety.openProfile")} onPress={() => router.push("/(drawer)/profile")} />
      <Button title={t("home.reportTitle")} variant="secondary" onPress={() => router.push("/report")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md, paddingBottom: spacing.lg },
  row: { flexDirection: "row", alignItems: "flex-start", gap: spacing.md },
  iconBox: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radius.md,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  textWrap: { flex: 1, minWidth: 0, gap: spacing.xs },
});
