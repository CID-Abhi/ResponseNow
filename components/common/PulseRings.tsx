import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import { colors, radius, sizes } from "@/constants/theme";

const PULSE_DURATION_MS = 2000;
const STAGGER_MS = 1000;

export interface PulseRingsProps {
  reduceMotion: boolean;
}

function createPulseLoop(anim: Animated.Value): Animated.CompositeAnimation {
  return Animated.loop(
    Animated.timing(anim, {
      toValue: 1,
      duration: PULSE_DURATION_MS,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    })
  );
}

export function PulseRings({ reduceMotion }: PulseRingsProps) {
  const ringOne = useRef(new Animated.Value(0)).current;
  const ringTwo = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduceMotion) return;

    const loopOne = createPulseLoop(ringOne);
    const loopTwo = createPulseLoop(ringTwo);
    loopOne.start();
    const delayTimer = setTimeout(() => loopTwo.start(), STAGGER_MS);

    return () => {
      clearTimeout(delayTimer);
      loopOne.stop();
      loopTwo.stop();
    };
  }, [reduceMotion, ringOne, ringTwo]);

  if (reduceMotion) {
    return null;
  }

  const renderRing = (anim: Animated.Value) => {
    const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1.15] });
    const opacity = anim.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 0.22, 0] });
    return (
      <Animated.View
        style={[styles.ring, { opacity, transform: [{ scale }] }]}
      />
    );
  };

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.container]}>
      {renderRing(ringOne)}
      {renderRing(ringTwo)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  ring: {
    position: "absolute",
    width: sizes.pulseRing,
    height: sizes.pulseRing,
    borderRadius: radius.full,
    borderWidth: sizes.borderThin,
    borderColor: colors.danger,
  },
});
