import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import {
  colors,
  fonts,
  fontSizes,
  radius,
  sizes,
  spacing,
} from "@/constants/theme";
import { useLanguageStore } from "@/store/languageStore";
import { Text } from "./Text";

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  style,
  ...props
}: InputProps) {
  const language = useLanguageStore((state) => state.language);
  const hasError = Boolean(error);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <Text variant="label" style={styles.label}>
          {label}
        </Text>
      ) : null}

      <View style={[styles.fieldRow, hasError ? styles.fieldRowError : undefined]}>
        {leftIcon ? (
          <Ionicons
            name={leftIcon}
            size={sizes.iconMd}
            color={hasError ? colors.danger : colors.textMuted}
            style={styles.leftIcon}
          />
        ) : null}

        <TextInput
          accessibilityLabel={props.accessibilityLabel ?? label}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { fontFamily: fonts[language].regular }, style]}
          {...props}
        />

        {rightIcon ? (
          <Pressable
            onPress={onRightIconPress}
            hitSlop={spacing.sm}
            style={styles.rightButton}
          >
            <Ionicons
              name={rightIcon}
              size={sizes.iconMd}
              color={colors.textMuted}
            />
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <Text
          variant="caption"
          color={colors.danger}
          accessibilityLiveRegion="polite"
          style={styles.message}
        >
          {error}
        </Text>
      ) : helperText ? (
        <Text variant="caption" color={colors.textMuted} style={styles.message}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { marginBottom: spacing.xs },
  fieldRow: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: sizes.touchTarget,
    borderWidth: sizes.borderThin,
    borderColor: colors.border,
    borderRadius: radius.input,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
  },
  fieldRowError: { borderColor: colors.danger },
  leftIcon: { marginRight: spacing.sm },
  rightButton: { marginLeft: spacing.sm },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.md,
    paddingVertical: spacing.sm,
  },
  message: { marginTop: spacing.xs },
});
