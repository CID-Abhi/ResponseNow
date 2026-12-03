import React, { type ReactNode } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";
import { colors, spacing } from "@/constants/theme";

export interface ScreenProps {
  children: ReactNode;
  header?: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  edges?: Edge[];
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
}

const DEFAULT_EDGES: Edge[] = ["top", "left", "right"];
const HEADER_BODY_EDGES: Edge[] = ["left", "right", "bottom"];

export function Screen({
  children,
  header,
  scroll = false,
  padded = true,
  edges,
  backgroundColor = colors.background,
  style,
  contentContainerStyle,
}: ScreenProps) {
  const paddingStyle = padded ? styles.padded : undefined;
  const resolvedEdges = edges ?? (header ? HEADER_BODY_EDGES : DEFAULT_EDGES);

  return (
    <View style={[styles.root, { backgroundColor }, style]}>
      {header}
      <SafeAreaView edges={resolvedEdges} style={styles.flex}>
        {scroll ? (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={[styles.scrollContent, paddingStyle, contentContainerStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.flex, paddingStyle, contentContainerStyle]}>{children}</View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  padded: { padding: spacing.md },
  scrollContent: { flexGrow: 1 },
});
