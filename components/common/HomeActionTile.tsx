import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/components/ui";
import { colors, radius, shadows, sizes, spacing } from "@/constants/theme";
import { useReduceMotion } from "@/hooks/useReduceMotion";

export type HomeTileTone = "primary" | "danger";

export interface HomeActionTileProps {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  tone?: HomeTileTone;
  loading?: boolean;
  index?: number;
}

export function HomeActionTile({
  title,
  subtitle,
  icon,
  onPress,
  tone = "primary",
  loading = false,
  index = 0,
}: HomeActionTileProps) {
  const reduceMotion = useReduceMotion();
  const enterAnim = useRef(new Animated.Value(reduceMotion ? 1 : 0)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (reduceMotion) {
      enterAnim.setValue(1);
      return;
    }
    Animated.timing(enterAnim, {
      toValue: 1,
      duration: 320,
      delay: index * 70,
      useNativeDriver: true,
    }).start();
  }, [enterAnim, index, reduceMotion]);

  const animatePress = (toValue: number) => {
    if (reduceMotion) return;
    Animated.spring(pressScale, { toValue, useNativeDriver: true }).start();
  };

  const isDanger = tone === "danger";
  const iconBg = isDanger ? colors.danger : colors.primaryLight;
  const iconColor = isDanger ? colors.white : colors.navy;
  const translateY = enterAnim.interpolate({ inputRange: [0, 1], outputRange: [14, 0] });

  return (
    <Animated.View style={[styles.wrap, { opacity: enterAnim, transform: [{ translateY }, { scale: pressScale }] }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        disabled={loading}
        onPressIn={() => animatePress(0.96)}
        onPressOut={() => animatePress(1)}
        onPress={() => { void Haptics.selectionAsync(); onPress(); }}
        style={({ pressed }) => [styles.tile, isDanger && styles.dangerTile, pressed && styles.pressed]}
      >
        <View style={styles.topRow}>
          <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
            {loading ? (
              <ActivityIndicator size="small" color={iconColor} />
            ) : (
              <Ionicons name={icon} size={sizes.iconMd} color={iconColor} />
            )}
          </View>
          <Ionicons name="arrow-forward" size={sizes.iconSm} color={isDanger ? colors.danger : colors.mutedLight} />
        </View>
        <View style={styles.textWrap}>
          <Text variant="label" weight="bold" color={isDanger ? colors.danger : colors.navy} numberOfLines={1}>
            {title}
          </Text>
          <Text variant="caption" color={colors.textMuted} numberOfLines={2}>
            {subtitle}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexBasis: "47%", flexGrow: 1 },
  tile: {
    minHeight: sizes.touchTarget * 2 + spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    justifyContent: "space-between",
    gap: spacing.md,
    borderWidth: sizes.borderThin,
    borderColor: colors.border,
    ...shadows.soft,
  },
  dangerTile: { backgroundColor: colors.dangerLight, borderColor: colors.dangerLight },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  iconBox: { width: sizes.logoAuth + spacing.xs, height: sizes.logoAuth + spacing.xs, borderRadius: radius.md, alignItems: "center", justifyContent: "center" },
  textWrap: { gap: spacing.xs / 2 },
  pressed: { opacity: 0.9 },
});
