import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { AuthLayout, ConnectionBanner, ErrorBanner } from "@/components/common";
import { Button, Input, Text } from "@/components/ui";
import { colors, sizes, spacing } from "@/constants/theme";
import { useSignIn } from "@/hooks/useSignIn";
import { useT } from "@/hooks/useT";

export default function SignInScreen() {
  const { t } = useT();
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
    <Text variant="caption" color={colors.textMuted} align="center">
      {t("auth.legalPrefix")}
      <Link href="/(auth)/terms">
        <Text variant="caption" weight="semibold" color={colors.navy}>
          {t("auth.terms")}
        </Text>
      </Link>
      {t("auth.legalAnd")}
      <Link href="/(auth)/privacy">
        <Text variant="caption" weight="semibold" color={colors.navy}>
          {t("auth.privacy")}
        </Text>
      </Link>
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
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  headingBlock: { gap: spacing.xs, marginBottom: spacing.sm },
  reassuranceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  reassuranceText: { flexShrink: 1 },
});
