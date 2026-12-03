import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AuthLayout, EmptyState } from "@/components/common";
import { Badge, Button, OtpInput, Text } from "@/components/ui";
import { colors, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import { useVerifyOtp } from "@/hooks/useVerifyOtp";

export default function VerifyScreen() {
  const router = useRouter();
  const { t } = useT();
  const { email } = useLocalSearchParams<{ email?: string }>();
  const resolvedEmail = typeof email === "string" ? email : "";

  const {
    code, error, isVerifying, isResending, secondsLeft, countdownLabel,
    resentToastVisible, handleCodeChange, submit, resend,
  } = useVerifyOtp(resolvedEmail);

  if (!resolvedEmail) {
    return (
      <AuthLayout>
        <EmptyState
          title={t("auth.noEmailTitle")}
          description={t("auth.noEmailDesc")}
          icon="mail-outline"
          actionLabel={t("auth.goToSignIn")}
          onAction={() => router.replace("/(auth)/signin")}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("common.back")}
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={sizes.iconLg} color={colors.navy} />
      </Pressable>

      <View style={styles.headingBlock}>
        <Text variant="title" weight="bold">{t("auth.enterCode")}</Text>
        <Text variant="body" color={colors.textMuted}>
          {t("auth.sentCodePrefix")}
          <Text variant="body" weight="bold" color={colors.text}>{resolvedEmail}</Text>
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("auth.changeEmail")}
          onPress={() => router.back()}
          style={styles.changeEmailBtn}
        >
          <Text variant="label" color={colors.navy}>{t("auth.changeEmail")}</Text>
        </Pressable>
      </View>

      <OtpInput
        value={code}
        onChange={handleCodeChange}
        onComplete={(completed) => void submit(completed)}
        error={Boolean(error)}
        disabled={isVerifying}
      />

      {error ? (
        <Text variant="caption" color={colors.danger} accessibilityLiveRegion="polite" align="center">
          {error}
        </Text>
      ) : null}

      <Button
        title={t("auth.verify")}
        loading={isVerifying}
        loadingLabel={t("auth.verifying")}
        disabled={code.length < 6 || isVerifying}
        onPress={() => void submit()}
      />

      {resentToastVisible ? (
        <View style={styles.toastWrap}>
          <Badge label={t("auth.newCodeSent")} variant="success" />
        </View>
      ) : null}

      <View style={styles.resendBlock}>
        <View style={styles.resendRow}>
          <Text variant="caption" color={colors.textMuted}>{t("auth.didntGetIt")}</Text>
          {secondsLeft > 0 ? (
            <Text variant="caption" weight="semibold" color={colors.textMuted}>
              {t("auth.resendInClock", { time: countdownLabel })}
            </Text>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t("auth.resendCode")}
              disabled={isResending}
              onPress={() => void resend()}
              style={styles.resendTouch}
            >
              <Text variant="label" color={colors.navy}>
                {isResending ? t("auth.sending") : t("auth.resendCode")}
              </Text>
            </Pressable>
          )}
        </View>
        <Text variant="caption" color={colors.textMuted} align="center">
          {t("auth.spamHint")}
        </Text>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  backButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  headingBlock: { gap: spacing.xs },
  changeEmailBtn: { alignSelf: "flex-start", minHeight: sizes.touchTarget, justifyContent: "center" },
  toastWrap: { alignItems: "center" },
  resendBlock: { alignItems: "center", gap: spacing.xs, marginTop: spacing.xs },
  resendRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  resendTouch: { minHeight: sizes.touchTarget, justifyContent: "center" },
});
