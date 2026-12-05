import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { AppHeader, ErrorBanner } from "@/components/common";
import { Badge, Card, Screen, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useDrawerToggle } from "@/hooks/useDrawerToggle";
import { useT } from "@/hooks/useT";
import type { TranslationKey } from "@/i18n";
import { dialPhoneNumber } from "@/utils/phone";

type HelplineItem = {
  number: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: keyof typeof Ionicons.glyphMap;
  urgent?: boolean;
};

const HELPLINES: HelplineItem[] = [
  { number: "112", titleKey: "helplines.emergencyTitle", descKey: "helplines.emergencyDesc", icon: "warning", urgent: true },
  { number: "100", titleKey: "helplines.policeTitle", descKey: "helplines.policeDesc", icon: "shield", urgent: true },
  { number: "1091", titleKey: "helplines.womenTitle", descKey: "helplines.womenDesc", icon: "heart" },
  { number: "1098", titleKey: "helplines.childTitle", descKey: "helplines.childDesc", icon: "happy" },
  { number: "108", titleKey: "helplines.ambulanceTitle", descKey: "helplines.ambulanceDesc", icon: "medkit" },
  { number: "1930", titleKey: "helplines.cyberTitle", descKey: "helplines.cyberDesc", icon: "laptop" },
  { number: "101", titleKey: "helplines.fireTitle", descKey: "helplines.fireDesc", icon: "flame", urgent: true },
];

export default function HelplinesScreen() {
  const { t } = useT();
  const toggleDrawer = useDrawerToggle();
  const [dialError, setDialError] = useState<string | null>(null);

  const handleDial = async (phone: string) => {
    setDialError(null);
    const err = await dialPhoneNumber(phone);
    if (err) setDialError(err);
  };

  const header = (
    <AppHeader variant="brand" title={t("nav.helplines")} onLogoPress={toggleDrawer} />
  );

  return (
    <Screen header={header} scroll contentContainerStyle={styles.content}>
      {dialError ? <ErrorBanner message={dialError} /> : null}
      <Text variant="body" color={colors.textMuted}>{t("helplines.intro")}</Text>

      {HELPLINES.map((item) => {
        const iconBg = item.urgent ? colors.dangerLight : colors.primaryLight;
        const iconColor = item.urgent ? colors.danger : colors.navy;
        return (
          <Card key={item.number} onPress={() => void handleDial(item.number)}>
            <View style={styles.row}>
              <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
                <Ionicons name={item.icon} size={sizes.iconLg} color={iconColor} />
              </View>
              <View style={styles.textWrap}>
                <View style={styles.titleRow}>
                  <Text variant="body" weight="bold" style={styles.title}>{t(item.titleKey)}</Text>
                  <Badge label={item.number} variant={item.urgent ? "danger" : "primary"} />
                </View>
                <Text variant="caption" color={colors.textMuted}>{t(item.descKey)}</Text>
              </View>
              <View style={styles.callBadge}>
                <Ionicons name="call" size={sizes.iconSm} color={colors.white} />
              </View>
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.sm, paddingBottom: spacing.lg },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  iconBox: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  textWrap: { flex: 1, minWidth: 0, gap: spacing.xs },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  title: { flex: 1 },
  callBadge: {
    width: sizes.logoAuth,
    height: sizes.logoAuth,
    borderRadius: radius.full,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
});
