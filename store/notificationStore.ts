import { Ionicons } from "@expo/vector-icons";
import { create } from "zustand";
import type { TranslationKey } from "@/i18n";

export type NotificationTone = "primary" | "warning" | "success";
export type NotificationTarget = "/(drawer)/complaints" | "/(drawer)/stations" | "/(drawer)/profile";

export interface AppNotification {
  id: string;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
  timeKey: TranslationKey;
  icon: keyof typeof Ionicons.glyphMap;
  tone: NotificationTone;
  read: boolean;
  target?: NotificationTarget;
}

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    titleKey: "notifications.item1Title",
    bodyKey: "notifications.item1Body",
    timeKey: "notifications.item1Time",
    icon: "checkmark-circle",
    tone: "success",
    read: false,
    target: "/(drawer)/complaints",
  },
  {
    id: "n2",
    titleKey: "notifications.item2Title",
    bodyKey: "notifications.item2Body",
    timeKey: "notifications.item2Time",
    icon: "warning",
    tone: "warning",
    read: false,
    target: "/(drawer)/stations",
  },
  {
    id: "n3",
    titleKey: "notifications.item3Title",
    bodyKey: "notifications.item3Body",
    timeKey: "notifications.item3Time",
    icon: "shield-checkmark",
    tone: "primary",
    read: true,
    target: "/(drawer)/profile",
  },
];

interface NotificationState {
  items: AppNotification[];
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>()((set) => ({
  items: INITIAL_NOTIFICATIONS,
  markRead: (id) =>
    set((state) => ({
      items: state.items.map((item) => (item.id === id ? { ...item, read: true } : item)),
    })),
  markAllRead: () =>
    set((state) => ({
      items: state.items.map((item) => ({ ...item, read: true })),
    })),
  clearAll: () => set({ items: [] }),
}));
