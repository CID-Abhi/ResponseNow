import { Drawer } from "expo-router/drawer";
import React from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AppDrawerContent } from "@/components/common";
import { colors, radius, shadows } from "@/constants/theme";

const DRAWER_ROUTES = [
  "index",
  "complaints",
  "stations",
  "helplines",
  "safety",
  "profile",
] as const;

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <Drawer
        drawerContent={(props) => <AppDrawerContent {...props} />}
        screenOptions={{
          headerShown: false,
          drawerType: "front",
          drawerStyle: {
            backgroundColor: colors.surface,
            width: "84%",
            maxWidth: 340,
            borderTopRightRadius: radius.xl,
            borderBottomRightRadius: radius.xl,
            overflow: "hidden",
            ...shadows.card,
          },
        }}
      >
        {DRAWER_ROUTES.map((name) => (
          <Drawer.Screen key={name} name={name} />
        ))}
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
