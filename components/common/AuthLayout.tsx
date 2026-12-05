import { StatusBar } from "expo-status-bar";
import React, { type ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, sizes, spacing } from "@/constants/theme";
import { useResponsiveLayout } from "@/hooks/useResponsiveLayout";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";

export interface AuthLayoutProps {
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthLayout({ children, footer }: AuthLayoutProps) {
  const { isCompactHeight, isKeyboardOpen, isTablet, sidePadding } =
    useResponsiveLayout();
  const tightVertical = isCompactHeight || isKeyboardOpen;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom", "left", "right"]}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[
              styles.inner,
              {
                paddingHorizontal: sidePadding,
                paddingVertical: tightVertical ? spacing.sm : spacing.md,
              },
            ]}
          >
            <View
              style={[
                styles.topRow,
                { marginBottom: tightVertical ? spacing.md : spacing.lg },
              ]}
            >
              <Logo variant="mark" size={sizes.logoAuth} />
              <LanguageSwitch />
            </View>

            <View
              style={[
                styles.content,
                isTablet ? styles.contentTablet : undefined,
                tightVertical ? styles.contentTopAligned : undefined,
              ]}
            >
              {children}
            </View>

            {footer ? (
              <View
                style={[
                  styles.footer,
                  { paddingTop: tightVertical ? spacing.md : spacing.lg },
                ]}
              >
                {footer}
              </View>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  inner: {
    flexGrow: 1,
    width: "100%",
    maxWidth: sizes.authMaxWidth,
    alignSelf: "center",
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    gap: spacing.md,
  },
  contentTablet: {
    paddingVertical: spacing.lg,
  },
  contentTopAligned: {
    justifyContent: "flex-start",
    paddingTop: spacing.xs,
  },
  footer: {
    alignItems: "center",
    paddingBottom: spacing.xs,
  },
});
