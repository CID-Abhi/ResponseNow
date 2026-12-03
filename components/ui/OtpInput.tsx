import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { colors, radius, sizes, spacing } from "@/constants/theme";
import { useT } from "@/hooks/useT";
import { Text } from "./Text";

const OTP_LENGTH = 6;

export interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
}

export function OtpInput({
  value,
  onChange,
  onComplete,
  error = false,
  disabled = false,
}: OtpInputProps) {
  const { t } = useT();
  const inputRef = useRef<TextInput>(null);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const [focused, setFocused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const prevErrorRef = useRef(false);

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((on) => {
      if (mounted) setReduceMotion(on);
    });
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduceMotion);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  useEffect(() => {
    const justErrored = error && !prevErrorRef.current;
    prevErrorRef.current = error;
    if (!justErrored) return;

    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    if (reduceMotion) return;

    const step = (toValue: number) =>
      Animated.timing(shakeAnim, { toValue, duration: 55, useNativeDriver: true });
    Animated.sequence([step(-8), step(8), step(-6), step(6), step(0)]).start();
  }, [error, reduceMotion, shakeAnim]);

  const handleChangeText = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, OTP_LENGTH);
    onChange(digits);
    if (digits.length === OTP_LENGTH) {
      onComplete?.(digits);
    }
  };

  const activeIndex = Math.min(value.length, OTP_LENGTH - 1);

  return (
    <Pressable
      onPress={() => !disabled && inputRef.current?.focus()}
      accessibilityLabel={t("auth.otpGroupA11y")}
      style={styles.wrapper}
    >
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType="number-pad"
        maxLength={OTP_LENGTH}
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        autoFocus
        editable={!disabled}
        caretHidden
        accessibilityLabel={t("auth.otpGroupA11y")}
        style={styles.hiddenInput}
      />
      <Animated.View style={[styles.row, { transform: [{ translateX: shakeAnim }] }]}>
        {Array.from({ length: OTP_LENGTH }, (_, idx) => {
          const digit = value[idx] ?? "";
          const isActive = focused && idx === activeIndex && !disabled;
          const borderColor = error
            ? colors.danger
            : isActive
              ? colors.navy
              : colors.border;

          return (
            <View
              key={idx}
              style={[
                styles.box,
                { borderColor },
                isActive ? styles.boxActive : undefined,
              ]}
            >
              <Text variant="title" weight="bold" align="center">
                {digit}
              </Text>
            </View>
          );
        })}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: "100%", alignItems: "center" },
  hiddenInput: { position: "absolute", width: 1, height: 1, opacity: 0 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: spacing.xs,
  },
  box: {
    flex: 1,
    maxWidth: sizes.otpBoxWidth,
    height: sizes.otpBoxHeight,
    borderRadius: radius.input,
    borderWidth: sizes.borderThin,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  boxActive: { borderWidth: sizes.divider },
});
