import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link, router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  Easing,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthField from "@/components/ui/AuthField";
import { forestTheme } from "@/constants/theme";

const { width, height } = Dimensions.get("window");

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.94)).current;
  const slideAnim = useRef(new Animated.Value(22)).current;
  const float1 = useRef(new Animated.Value(0)).current;
  const float2 = useRef(new Animated.Value(0)).current;
  const field1 = useRef(new Animated.Value(10)).current;
  const field2 = useRef(new Animated.Value(16)).current;
  const field3 = useRef(new Animated.Value(22)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 42,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const loop1 = Animated.loop(
      Animated.sequence([
        Animated.timing(float1, {
          toValue: 1,
          duration: 3600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float1, {
          toValue: 0,
          duration: 3600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const loop2 = Animated.loop(
      Animated.sequence([
        Animated.timing(float2, {
          toValue: 1,
          duration: 4600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float2, {
          toValue: 0,
          duration: 4600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    Animated.stagger(120, [
      Animated.timing(field1, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(field2, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(field3, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    loop1.start();
    loop2.start();

    return () => {
      loop1.stop();
      loop2.stop();
    };
  }, [fadeAnim, scaleAnim, slideAnim, float1, float2, field1, field2, field3]);

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Validation", "Email and password are required.");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      router.replace("/(user)/dashboard");
    } catch {
      Alert.alert("Login Failed", "Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const blob1Y = float1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 18],
  });

  const blob2Y = float2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -16],
  });

  const cardLift = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [10, 0],
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.floatingBlobOne,
          {
            transform: [
              { translateY: blob1Y },
              {
                scale: float1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.08],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.floatingBlobTwo,
          {
            transform: [
              { translateY: blob2Y },
              {
                scale: float2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 1.06],
                }),
              },
            ],
          },
        ]}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
              },
            ]}
          >
            <View style={styles.logoShell}>
              <Image
                source={require("../../assets/images/cid_logo.png")}
                style={styles.logo}
                contentFit="contain"
                transition={350}
              />
            </View>
            <Text style={styles.subtitle}>
              Sign in to continue using your HealthyCop.
            </Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.card,
              {
                opacity: fadeAnim,
                transform: [{ translateY: cardLift }, { scale: scaleAnim }],
              },
            ]}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Sign In</Text>
              <Text style={styles.cardSubtitle}>
                Use your registered email and password.
              </Text>
            </View>

            <Animated.View style={{ transform: [{ translateX: field1 }] }}>
              <AuthField
                label="Email"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon="mail-outline"
                value={email}
                onChangeText={setEmail}
              />
            </Animated.View>

            <Animated.View style={{ transform: [{ translateX: field2 }] }}>
              <AuthField
                label="Password"
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                leftIcon="lock-closed-outline"
                rightIcon={showPassword ? "eye-outline" : "eye-off-outline"}
                onRightIconPress={() => setShowPassword((s) => !s)}
                value={password}
                onChangeText={setPassword}
              />
            </Animated.View>

            <Animated.View style={{ transform: [{ translateX: field3 }] }}>
              <Pressable style={styles.forgotWrap} onPress={() => {}}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>
            </Animated.View>

            <Pressable
              onPress={handleSignIn}
              disabled={isLoading}
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor: forestTheme.primary,
                  opacity: pressed ? 0.92 : 1,
                  transform: [{ scale: pressed ? 0.985 : 1 }],
                },
                isLoading && { opacity: 0.75 },
              ]}
            >
              {isLoading ? (
                <ActivityIndicator color={forestTheme.white} />
              ) : (
                <Text style={styles.primaryButtonText}>Sign In</Text>
              )}
            </Pressable>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>New here? </Text>
              <Link href="/signup" asChild>
                <Pressable>
                  <Text style={styles.footerLink}>Create account</Text>
                </Pressable>
              </Link>
            </View>
          </Animated.View>

          <View style={styles.bottomNoteCard}>
            <MaterialCommunityIcons
              name="information-outline"
              size={18}
              color={forestTheme.primary}
            />
            <Text style={styles.bottomNoteText}>
              © {new Date().getFullYear()} HealthyCop • C.I.D West Bengal
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: forestTheme.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: width > 400 ? 24 : 20,
    paddingVertical: height > 800 ? 42 : 28,
  },

  backgroundTop: {
    position: "absolute",
    top: -96,
    right: -78,
    width: 230,
    height: 230,
    borderRadius: 230,
    backgroundColor: "rgba(46, 125, 50, 0.10)",
  },
  backgroundBottom: {
    position: "absolute",
    bottom: -88,
    left: -92,
    width: 250,
    height: 250,
    borderRadius: 250,
    backgroundColor: "rgba(134, 236, 139, 0.14)",
  },
  floatingBlobOne: {
    position: "absolute",
    top: "18%",
    left: -30,
    width: 90,
    height: 90,
    borderRadius: 90,
    backgroundColor: "rgba(46, 125, 50, 0.08)",
  },
  floatingBlobTwo: {
    position: "absolute",
    bottom: "16%",
    right: -20,
    width: 70,
    height: 70,
    borderRadius: 70,
    backgroundColor: "rgba(134, 236, 139, 0.18)",
  },

  header: {
    alignItems: "center",
    marginBottom: 18,
  },
  logoShell: {
    width: 112,
    height: 112,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.85)",
    borderWidth: 1,
    borderColor: forestTheme.border,
    marginBottom: 14,
    shadowColor: forestTheme.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  logo: {
    width: 84,
    height: 84,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(46, 125, 50, 0.10)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 14,
  },
  badgeText: {
    color: forestTheme.primary,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    color: forestTheme.text,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 22,
    color: forestTheme.textLight,
    textAlign: "center",
    maxWidth: 320,
  },

  quickInfoRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  quickInfoChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: forestTheme.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  quickInfoText: {
    fontSize: 12,
    fontWeight: "700",
    color: forestTheme.text,
  },

  card: {
    backgroundColor: forestTheme.card,
    borderRadius: 30,
    paddingHorizontal: 22,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: forestTheme.border,
    shadowColor: forestTheme.shadow,
    shadowOpacity: 0.11,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 7,
  },
  cardHeader: {
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: forestTheme.text,
    letterSpacing: -0.3,
  },
  cardSubtitle: {
    fontSize: 13,
    color: forestTheme.textLight,
    marginTop: 4,
  },

  forgotWrap: {
    alignSelf: "flex-end",
    marginTop: -4,
    marginBottom: 18,
  },
  forgotText: {
    color: forestTheme.primary,
    fontWeight: "700",
  },

  primaryButton: {
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: forestTheme.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  primaryButtonText: {
    color: forestTheme.white,
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.4,
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 18,
    flexWrap: "wrap",
  },
  footerText: {
    color: forestTheme.text,
  },
  footerLink: {
    color: forestTheme.primary,
    fontWeight: "800",
  },
  bottomNoteCard: {
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.72)",
    borderWidth: 1,
    borderColor: forestTheme.border,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 18,
  },
  bottomNoteText: {
    fontSize: 12,
    color: forestTheme.textLight,
    fontWeight: "600",
  },
});