import type { Coords } from "./location";
import type { Station } from "./station";

export type SosStatus =
  | "waiting"
  | "active"
  | "acknowledged"
  | "dispatched"
  | "resolved"
  | "cancelled";

export type SosCloseReason = "safe" | "false_alarm";

export interface SosEvent {
  id: string;
  userId: string;
  coords: Coords;
  status: SosStatus;
  stationId?: string;
  station?: Station;
  acknowledgedBy?: string;
  note?: string;
  triggeredAt: string;
  resolvedAt?: string | null;
}
