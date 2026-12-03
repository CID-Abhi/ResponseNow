import React from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Text } from "@/components/ui";
import { colors, sizes, spacing } from "@/constants/theme";

export type LogoVariant = "mark" | "full" | "white";

export interface LogoProps {
  variant?: LogoVariant;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const SHIELD_PATH =
  "M128 16L216 50V118C216 176 176 220 128 240C80 220 40 176 40 118V50L128 16Z";
const PIN_PATH =
  "M128 54C102 54 82 74 82 100C82 135 128 186 128 186C128 186 174 135 174 100C174 74 154 54 128 54Z";
const PULSE_PATH = "M92 102H108L116 80L128 122L138 92L146 102H164";

export function Logo({
  variant = "mark",
  size = sizes.iconXl * 2,
  style,
}: LogoProps) {
  const isWhite = variant === "white";
  const shieldColor = isWhite ? colors.white : colors.navy;
  const pinColor = isWhite ? colors.navy : colors.white;

  const mark = (
    <Svg width={size} height={size} viewBox="0 0 256 256" fill="none">
      <Path d={SHIELD_PATH} fill={shieldColor} />
      <Path d={PIN_PATH} fill={pinColor} />
      <Path
        d={PULSE_PATH}
        stroke={colors.danger}
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );

  if (variant !== "full") {
    return <View style={style}>{mark}</View>;
  }

  return (
    <View style={[styles.fullRow, style]}>
      {mark}
      <View>
        <Text variant="subtitle" weight="bold" color={colors.navy}>
          Response
        </Text>
        <Text variant="label" weight="semibold" color={colors.navy}>
          Bengal
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fullRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
});
