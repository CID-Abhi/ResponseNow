import * as Haptics from "expo-haptics";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Easing } from "react-native";

const HOLD_DURATION_MS = 3000;

export function useHoldProgress(
  onComplete: () => void | Promise<void>,
  disabled: boolean
) {
  const [isHolding, setIsHolding] = useState(false);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const animRef = useRef<Animated.CompositeAnimation | null>(null);
  const hapticRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopHaptics = useCallback(() => {
    if (hapticRef.current) {
      clearInterval(hapticRef.current);
      hapticRef.current = null;
    }
  }, []);

  useEffect(() => () => {
    stopHaptics();
    animRef.current?.stop();
  }, [stopHaptics]);

  const onPressIn = () => {
    if (disabled) return;
    setIsHolding(true);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    stopHaptics();
    hapticRef.current = setInterval(() => {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }, 900);

    animRef.current?.stop();
    const anim = Animated.timing(progressAnim, {
      toValue: 1,
      duration: HOLD_DURATION_MS,
      easing: Easing.linear,
      useNativeDriver: false,
    });
    animRef.current = anim;
    anim.start(({ finished }) => {
      stopHaptics();
      setIsHolding(false);
      if (!finished) return;
      progressAnim.setValue(0);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      void onComplete();
    });
  };

  const onPressOut = () => {
    stopHaptics();
    setIsHolding(false);
    animRef.current?.stop();
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  return { isHolding, progressAnim, onPressIn, onPressOut };
}
