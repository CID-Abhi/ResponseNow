import type { Coords } from "./location";
import type { Station } from "./station";

export type IncidentCategory =
  | "theft"
  | "assault"
  | "harassment"
  | "traffic"
  | "cyber"
  | "missing"
  | "other";

export type IncidentStatus =
  | "submitted"
  | "acknowledged"
  | "in_progress"
  | "resolved"
  | "closed";

export type IncidentPriority = "low" | "medium" | "high" | "critical";

export interface ComplaintTimelineEntry {
  id?: string;
  status: IncidentStatus;
  message?: string;
  note?: string;
  actor?: string;
  createdAt: string;
}

export interface Incident {
  id: string;
  trackingId?: string;
  userId: string;
  title: string;
  description: string;
  category: IncidentCategory;
  status: IncidentStatus;
  priority?: IncidentPriority;
  coords?: Coords;
  address?: string;
  mediaUrls?: string[];
  stationId?: string;
  station?: Station;
  timeline?: ComplaintTimelineEntry[];
  createdAt: string;
  updatedAt?: string;
}
