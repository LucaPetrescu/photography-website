import type { LucideIcon } from "lucide-react";
import { User, CalendarDays, Sparkles } from "lucide-react";

export type ServiceId = "private-session" | "events" | "personalized";

/**
 * Structural service data only: name, description, details and pricing copy
 * live in the translation catalogs under `servicesPage.items.<id>`.
 */
export type Service = {
  id: ServiceId;
  icon: LucideIcon;
};

export const services: Service[] = [
  { id: "private-session", icon: User },
  { id: "events", icon: CalendarDays },
  { id: "personalized", icon: Sparkles },
];
