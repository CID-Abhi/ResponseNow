import * as Haptics from "expo-haptics";
import { useNavigation } from "expo-router";
import type { DrawerNavigationProp } from "expo-router/drawer";
import { useCallback } from "react";

type ParamMap = Record<string, object | undefined>;

export function useDrawerToggle(): () => void {
  const navigation = useNavigation<DrawerNavigationProp<ParamMap>>();

  return useCallback(() => {
    void Haptics.selectionAsync();
    navigation.toggleDrawer();
  }, [navigation]);
}
