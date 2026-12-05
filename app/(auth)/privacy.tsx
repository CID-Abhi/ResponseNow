import { useRouter } from "expo-router";
import React from "react";
import {
  LegalDocumentView,
  type LegalClauseConfig,
  type LegalHighlightConfig,
} from "@/components/common";

const HIGHLIGHTS: LegalHighlightConfig[] = [
  { icon: "lock-closed-outline", labelKey: "privacy.h1" },
  { icon: "ban-outline", labelKey: "privacy.h2" },
  { icon: "navigate-outline", labelKey: "privacy.h3" },
];

const SECTIONS: LegalClauseConfig[] = [
  { icon: "person-outline", titleKey: "privacy.s1Title", bodyKey: "privacy.s1Body" },
  { icon: "camera-outline", titleKey: "privacy.s2Title", bodyKey: "privacy.s2Body" },
  { icon: "share-social-outline", titleKey: "privacy.s3Title", bodyKey: "privacy.s3Body" },
  { icon: "lock-closed-outline", titleKey: "privacy.s4Title", bodyKey: "privacy.s4Body" },
];

export default function PrivacyScreen() {
  const router = useRouter();

  return (
    <LegalDocumentView
      titleKey="auth.privacyTitle"
      badgeKey="privacy.badge"
      updatedKey="privacy.updated"
      introKey="privacy.intro"
      heroIcon="shield-checkmark-outline"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      actionTitleKey="privacy.readTerms"
      onActionPress={() => router.replace("/(auth)/terms")}
    />
  );
}
