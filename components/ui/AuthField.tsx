import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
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
import { Text } from "./Text";

type Props = TextInputProps & {
  label: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
};

export default function AuthField({
  label,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  ...props
}: Props) {
  return (
    <View style={[styles.wrapper, containerStyle]}>
      <Text variant="label" style={styles.label}>
        {label}
      </Text>

      <View style={styles.fieldRow}>
        {leftIcon ? (
          <Ionicons
            name={leftIcon}
            size={sizes.iconMd}
            color={colors.textMuted}
            style={styles.leftIcon}
          />
        ) : null}

        <TextInput
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          {...props}
        />

        {rightIcon ? (
          <TouchableOpacity onPress={onRightIconPress} activeOpacity={0.7}>
            <Ionicons
              name={rightIcon}
              size={sizes.iconMd}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { marginBottom: spacing.sm },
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
  leftIcon: { marginRight: spacing.sm },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: fontSizes.md,
    fontFamily: fonts.en.regular,
  },
});
