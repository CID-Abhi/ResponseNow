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

export default function SignUpScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;
  const float1 = useRef(new Animated.Value(0)).current;
  const float2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 750,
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
        duration: 750,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const loop1 = Animated.loop(
      Animated.sequence([
        Animated.timing(float1, {
          toValue: 1,
          duration: 3200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float1, {
          toValue: 0,
          duration: 3200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const loop2 = Animated.loop(
      Animated.sequence([
        Animated.timing(float2, {
          toValue: 1,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float2, {
          toValue: 0,
          duration: 4200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    loop1.start();
    loop2.start();

    return () => {
      loop1.stop();
      loop2.stop();
    };
  }, [fadeAnim, scaleAnim, slideAnim, float1, float2]);

  const handleSignUp = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert("Validation", "Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Validation", "Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      router.replace("/signin");
    } catch {
      Alert.alert("Sign Up Failed", "Please try again.");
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
    outputRange: [12, 0],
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
              Sign Up to continue using your HealthyCop.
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
            <Text style={styles.cardTitle}>Sign Up</Text>

            <AuthField
              label="Full Name"
              placeholder="Enter your full name"
              leftIcon="person-outline"
              value={fullName}
              onChangeText={setFullName}
            />

            <AuthField
              label="Email"
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon="mail-outline"
              value={email}
              onChangeText={setEmail}
            />

            <AuthField
              label="Password"
              placeholder="Create a password"
              secureTextEntry={!showPassword}
              leftIcon="lock-closed-outline"
              rightIcon={showPassword ? "eye-outline" : "eye-off-outline"}
              onRightIconPress={() => setShowPassword((s) => !s)}
              value={password}
              onChangeText={setPassword}
            />

            <AuthField
              label="Confirm Password"
              placeholder="Confirm your password"
              secureTextEntry={!showConfirmPassword}
              leftIcon="shield-checkmark-outline"
              rightIcon={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
              onRightIconPress={() => setShowConfirmPassword((s) => !s)}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <Pressable
              onPress={handleSignUp}
              disabled={isLoading}
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor: forestTheme.primary,
                  opacity: pressed ? 0.92 : 1,
                  transform: pressed ? [{ scale: 0.985 }] : [{ scale: 1 }],
                },
                isLoading && { opacity: 0.75 },
              ]}
            >
              {isLoading ? (
                <ActivityIndicator color={forestTheme.white} />
              ) : (
                <Text style={styles.primaryButtonText}>Create Account</Text>
              )}
            </Pressable>

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <Link href="/signin" asChild>
                <Pressable>
                  <Text style={styles.footerLink}>Sign in</Text>
                </Pressable>
              </Link>
            </View>
          </Animated.View>

          <Text style={styles.footerNote}>
            © {new Date().getFullYear()} HealthyCop • C.I.D West Bengal
          </Text>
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
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.82)",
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
    fontSize: 30,
    lineHeight: 34,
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

  cardTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: forestTheme.text,
    marginBottom: 18,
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
    marginTop: 4,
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
  footerNote: {
    textAlign: "center",
    fontSize: 12,
    color: forestTheme.textLight,
    marginTop: 18,
  },
});