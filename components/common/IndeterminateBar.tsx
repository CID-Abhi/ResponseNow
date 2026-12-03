import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import { colors, radius, sizes } from "@/constants/theme";

const LOOP_DURATION_MS = 1200;
const FILL_WIDTH = sizes.progressWidth * 0.4;

export interface IndeterminateBarProps {
  reduceMotion: boolean;
}

export function IndeterminateBar({ reduceMotion }: IndeterminateBarProps) {
  const translateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduceMotion) return;

    const loop = Animated.loop(
      Animated.timing(translateAnim, {
        toValue: 1,
        duration: LOOP_DURATION_MS,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      })
    );
    loop.start();

    return () => loop.stop();
  }, [reduceMotion, translateAnim]);

  const translateX = translateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-FILL_WIDTH, sizes.progressWidth],
  });

  return (
    <View style={styles.track}>
      <Animated.View
        style={[
          styles.fill,
          reduceMotion ? styles.staticFill : { transform: [{ translateX }] },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: sizes.progressWidth,
    height: sizes.progressHeight,
    borderRadius: radius.full,
    backgroundColor: colors.whiteTrack,
    overflow: "hidden",
  },
  fill: {
    width: FILL_WIDTH,
    height: "100%",
    borderRadius: radius.full,
    backgroundColor: colors.white,
  },
  staticFill: {
    width: "50%",
    alignSelf: "center",
  },
});
