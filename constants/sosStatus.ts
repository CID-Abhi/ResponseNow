import type { BadgeVariant } from "@/components/ui";
import type { TranslationKey } from "@/i18n";
import type { SosStatus } from "@/types";

export interface SosStatusDisplay {
  labelKey: TranslationKey;
  descriptionKey: TranslationKey;
  variant: BadgeVariant;
}

const WAITING_DISPLAY: SosStatusDisplay = {
  labelKey: "sos.waitingLabel",
  descriptionKey: "sos.waitingDesc",
  variant: "warning",
};

const ACKNOWLEDGED_DISPLAY: SosStatusDisplay = {
  labelKey: "sos.ackLabel",
  descriptionKey: "sos.ackDesc",
  variant: "success",
};

const CLOSED_DISPLAY: SosStatusDisplay = {
  labelKey: "sos.closedLabel",
  descriptionKey: "sos.closedDesc",
  variant: "neutral",
};

export const SOS_STATUS_DISPLAY: Record<SosStatus, SosStatusDisplay> = {
  waiting: WAITING_DISPLAY,
  active: WAITING_DISPLAY,
  acknowledged: ACKNOWLEDGED_DISPLAY,
  dispatched: ACKNOWLEDGED_DISPLAY,
  resolved: CLOSED_DISPLAY,
  cancelled: CLOSED_DISPLAY,
};
