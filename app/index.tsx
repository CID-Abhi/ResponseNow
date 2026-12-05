import { Redirect } from "expo-router";
import { View } from "react-native";
import { colors } from "@/constants/theme";
import { useAuthStore } from "@/store/authStore";

export default function Index() {
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isHydrated) {
    return <View style={{ flex: 1, backgroundColor: colors.navy }} />;
  }

  return <Redirect href={isAuthenticated ? "/(drawer)" : "/(auth)/signin"} />;
}
