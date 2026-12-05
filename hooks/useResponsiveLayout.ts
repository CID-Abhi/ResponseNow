import { useEffect, useState } from "react";
import { Keyboard, useWindowDimensions } from "react-native";
import { spacing } from "@/constants/theme";

export function useResponsiveLayout() {
  const { width, height, fontScale } = useWindowDimensions();
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => setIsKeyboardOpen(true));
    const hideSub = Keyboard.addListener("keyboardDidHide", () => setIsKeyboardOpen(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const isCompactWidth = width < 380;
  const isCompactHeight = height < 700;
  const isTablet = width >= 600;
  const isLargeFont = fontScale > 1.15;
  const sidePadding = width < 360 ? spacing.md : spacing.lg;

  return {
    width,
    height,
    isCompactWidth,
    isCompactHeight,
    isTablet,
    isLargeFont,
    isKeyboardOpen,
    sidePadding,
  };
}
