import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { AppHeader } from "@/components/common/AppHeader";
import { LegalSection } from "@/components/common/LegalSection";
import { Badge, Button, Card, Screen, Text } from "@/components/ui";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { useT } from "@/hooks/useT";
import type { TranslationKey } from "@/i18n";

type IconName = keyof typeof Ionicons.glyphMap;

export interface LegalClauseConfig {
  icon: IconName;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
}

export interface LegalHighlightConfig {
  icon: IconName;
  labelKey: TranslationKey;
}

export interface LegalDocumentViewProps {
  titleKey: TranslationKey;
  badgeKey: TranslationKey;
  updatedKey: TranslationKey;
  introKey: TranslationKey;
  heroIcon: IconName;
  highlights: LegalHighlightConfig[];
  sections: LegalClauseConfig[];
  actionTitleKey: TranslationKey;
  onActionPress: () => void;
}

export function LegalDocumentView({
  titleKey, badgeKey, updatedKey, introKey, heroIcon,
  highlights, sections, actionTitleKey, onActionPress,
}: LegalDocumentViewProps) {
  const { t } = useT();
  const { isTablet } = useResponsiveLayout();
  const header = (
    <AppHeader variant="plain" title={t(titleKey)} subtitle={t(updatedKey)} showBack />
  );

  return (
    <Screen header={header} scroll>
      <View style={[styles.container, isTablet ? styles.tabletWrap : undefined]}>
        <Card variant="elevated" style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={styles.heroIconBox}>
              <Ionicons name={heroIcon} size={sizes.iconLg} color={colors.white} />
            </View>
            <View style={styles.heroMeta}>
              <Badge label={t(badgeKey)} variant="primary" />
              <Text variant="caption" color={colors.textMuted}>{t(updatedKey)}</Text>
            </View>
          </View>

          <Text variant="title" weight="bold" color={colors.navy}>{t(titleKey)}</Text>
          <Text variant="body" color={colors.textSecondary}>{t(introKey)}</Text>

          <View style={styles.pillRow}>
            {highlights.map((item) => (
              <View key={item.labelKey} style={styles.pill}>
                <Ionicons name={item.icon} size={sizes.iconSm} color={colors.navy} />
                <Text variant="caption" weight="semibold" color={colors.navy}>
                  {t(item.labelKey)}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {sections.map((section, index) => (
          <LegalSection
            key={section.titleKey}
            index={index}
            icon={section.icon}
            title={t(section.titleKey)}
            body={t(section.bodyKey)}
          />
        ))}

        <Button title={t(actionTitleKey)} variant="secondary" onPress={onActionPress} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", alignSelf: "center", gap: spacing.md, paddingBottom: spacing.lg },
  tabletWrap: { maxWidth: sizes.authMaxWidth * 1.4 },
  heroCard: { gap: spacing.sm, padding: spacing.lg },
  heroTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.sm },
  heroIconBox: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radius.md,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  heroMeta: { alignItems: "flex-end", gap: spacing.xs },
  pillRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, marginTop: spacing.xs },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.background,
    borderWidth: sizes.borderThin,
    borderColor: colors.border,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
});
