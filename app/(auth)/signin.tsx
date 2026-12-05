import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { AuthLayout, ConnectionBanner, ErrorBanner } from "@/components/common";
import { Button, Card, Input, Text } from "@/components/ui";
import { colors, sizes, spacing } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { useSignIn } from "@/hooks/useSignIn";
import { useT } from "@/hooks/useT";

export default function SignInScreen() {
  const router = useRouter();
  const { t } = useT();
  const { isCompactWidth } = useResponsiveLayout();
  const {
    email,
    fieldError,
    apiError,
    isLoading,
    canContinue,
    handleEmailChange,
    submit,
  } = useSignIn();

  const footer = (
    <Text variant="caption" color={colors.textMuted} align="center" style={styles.legalText}>
      {t("auth.legalPrefix")}
      <Text
        variant="caption"
        weight="semibold"
        color={colors.navy}
        accessibilityRole="link"
        onPress={() => router.push("/(auth)/terms")}
        style={styles.legalLink}
      >
        {t("auth.terms")}
      </Text>
      {t("auth.legalAnd")}
      <Text
        variant="caption"
        weight="semibold"
        color={colors.navy}
        accessibilityRole="link"
        onPress={() => router.push("/(auth)/privacy")}
        style={styles.legalLink}
      >
        {t("auth.privacy")}
      </Text>
      {t("auth.legalSuffix")}
    </Text>
  );

  return (
    <AuthLayout footer={footer}>
      <ConnectionBanner />

      <View style={styles.headingBlock}>
        <Text variant="title" weight="bold">
          {t("auth.welcomeHeading")}
        </Text>
        <Text variant="body" color={colors.textMuted}>
          {t("auth.signInSubtitle")}
        </Text>
      </View>

      <Card style={isCompactWidth ? styles.cardCompact : styles.cardRegular}>
        {apiError ? <ErrorBanner message={apiError} /> : null}

        <Input
          label={t("auth.emailLabel")}
          placeholder={t("auth.emailPlaceholder")}
          leftIcon="mail-outline"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="go"
          autoFocus
          value={email}
          onChangeText={handleEmailChange}
          onSubmitEditing={submit}
          error={fieldError ?? undefined}
          containerStyle={styles.inputWrap}
        />

        <Button
          title={t("auth.continue")}
          loading={isLoading}
          loadingLabel={t("auth.sendingCode")}
          disabled={!canContinue}
          onPress={submit}
        />

        <View style={styles.reassuranceRow}>
          <Ionicons
            name="lock-closed-outline"
            size={sizes.iconSm}
            color={colors.textMuted}
          />
          <Text variant="caption" color={colors.textMuted} style={styles.reassuranceText}>
            {t("auth.reassurance")}
          </Text>
        </View>
      </Card>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  headingBlock: { gap: spacing.xs },
  cardCompact: { padding: spacing.md, gap: spacing.md },
  cardRegular: { padding: spacing.lg, gap: spacing.md },
  inputWrap: { marginBottom: 0 },
  reassuranceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  reassuranceText: { flexShrink: 1 },
  legalText: { paddingHorizontal: spacing.sm },
  legalLink: { textDecorationLine: "underline" },
});
