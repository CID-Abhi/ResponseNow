import React from "react";
import {
  Text as RNText,
  type StyleProp,
  type TextProps as RNTextProps,
  type TextStyle,
} from "react-native";
import { colors, fonts, typography } from "@/constants/theme";
import { useLanguageStore } from "@/store/languageStore";

export type TextVariant = keyof typeof typography;
export type TextWeight = "regular" | "semibold" | "bold";

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: string;
  align?: TextStyle["textAlign"];
  style?: StyleProp<TextStyle>;
}

export function Text({
  variant = "body",
  weight,
  color = colors.text,
  align,
  style,
  children,
  ...props
}: TextProps) {
  const language = useLanguageStore((state) => state.language);
  const scale = typography[variant];
  const resolvedWeight = weight ?? scale.weight;
  const fontFamily = fonts[language][resolvedWeight];

  return (
    <RNText
      style={[
        {
          fontSize: scale.fontSize,
          lineHeight: scale.lineHeight,
          fontFamily,
          color,
        },
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}
