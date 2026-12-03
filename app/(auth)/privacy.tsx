import React from "react";
import { AppHeader } from "@/components/common";
import { Card, Screen, Text } from "@/components/ui";
import { useT } from "@/hooks/useT";

export default function PrivacyScreen() {
  const { t } = useT();

  return (
    <Screen header={<AppHeader variant="plain" title={t("auth.privacyTitle")} showBack />}>
      <Card>
        <Text variant="body">{t("auth.legalPlaceholder")}</Text>
      </Card>
    </Screen>
  );
}
