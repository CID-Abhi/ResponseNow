import type { Coords } from "./location";

export interface Station {
  id: string;
  name: string;
  code?: string;
  district?: string;
  address: string;
  phone?: string;
  coords: Coords;
  distanceKm?: number;
  isOpen24x7?: boolean;
  jurisdiction?: string;
}
