import { Tabs } from "expo-router";
import React from "react";
import { AppTabBar } from "@/components/common";
import { useT } from "@/hooks/useT";
import type { TranslationKey } from "@/i18n";

const TAB_ITEMS: { name: string; titleKey: TranslationKey }[] = [
  { name: "index", titleKey: "nav.home" },
  { name: "complaints", titleKey: "nav.complaints" },
  { name: "stations", titleKey: "nav.stations" },
  { name: "profile", titleKey: "nav.profile" },
];

export default function TabsLayout() {
  const { t } = useT();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <AppTabBar {...props} />}
    >
      {TAB_ITEMS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{ title: t(tab.titleKey) }}
        />
      ))}
    </Tabs>
  );
}
