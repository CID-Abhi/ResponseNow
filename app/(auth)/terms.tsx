import { useRouter } from "expo-router";
import React from "react";
import {
  LegalDocumentView,
  type LegalClauseConfig,
  type LegalHighlightConfig,
} from "@/components/common";

const HIGHLIGHTS: LegalHighlightConfig[] = [
  { icon: "call-outline", labelKey: "terms.h1" },
  { icon: "checkmark-circle-outline", labelKey: "terms.h2" },
  { icon: "shield-outline", labelKey: "terms.h3" },
];

const SECTIONS: LegalClauseConfig[] = [
  { icon: "call-outline", titleKey: "terms.s1Title", bodyKey: "terms.s1Body" },
  { icon: "checkmark-circle-outline", titleKey: "terms.s2Title", bodyKey: "terms.s2Body" },
  { icon: "location-outline", titleKey: "terms.s3Title", bodyKey: "terms.s3Body" },
  { icon: "refresh-outline", titleKey: "terms.s4Title", bodyKey: "terms.s4Body" },
];

export default function TermsScreen() {
  const router = useRouter();

  return (
    <LegalDocumentView
      titleKey="auth.termsTitle"
      badgeKey="terms.badge"
      updatedKey="terms.updated"
      introKey="terms.intro"
      heroIcon="document-text-outline"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      actionTitleKey="terms.readPrivacy"
      onActionPress={() => router.replace("/(auth)/privacy")}
    />
  );
}
