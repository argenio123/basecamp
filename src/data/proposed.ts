// PROPOSED operating facts, drafted on 2 Dec 2026 for the owner's sign-off (owner instruction: draft what no source
// gives, and label every value "Proposed"). This file is the single source of truth: change a value here and every
// page that shows it follows. Nothing here goes into JSON-LD structured data until the owner confirms it.
// English strings go through t(); their Filipino is in src/i18n/fil/phrases/proposed.ts.
import type { FacilityAnchor } from "@/content/constants";

/** Proposed opening day (YYYY-MM-DD, Asia/Manila). Not settings.openingDate: that one switches the site to live. */
export const PROPOSED_OPENING_DATE = "2027-03-06";
export const PROPOSED_OPENING_LABEL = "Proposed opening day: Saturday 6 March 2027";

/** One-line hours summary (settings.contact.hours shows the same text). */
export const PROPOSED_HOURS_SUMMARY = "Proposed hours: Mon–Fri 5:00 AM–10:00 PM · Sat–Sun 6:00 AM–8:00 PM";

export const PROPOSED_CLOSURES = "Good Friday, Christmas Day and New Year's Day";

/** Proposed hours per zone, keyed by facility anchor (see src/data/facilities.ts ZONES). */
export const PROPOSED_ZONE_HOURS: Partial<Record<FacilityAnchor, string>> = {
  arrival: "Mon–Fri 5:00 AM–10:00 PM · Sat–Sun 6:00 AM–8:00 PM",
  "training-zones": "Mon–Fri 5:00 AM–10:00 PM · Sat–Sun 6:00 AM–8:00 PM",
  "running-loop": "Daily 5:00 AM–6:30 PM",
  recovery: "Mon–Fri 7:00 AM–9:00 PM · Sat–Sun 8:00 AM–7:00 PM",
  "social-lounge": "Mon–Fri 5:00 AM–10:00 PM · Sat–Sun 6:00 AM–8:00 PM",
};

/** Hours by kind of access (the /schedule overview cards). */
export const PROPOSED_ACCESS_HOURS = {
  staffed: "Coach on the floor: Mon–Fri 6:00–10:00 AM and 4:00–9:00 PM · Sat–Sun 7:00 AM–12:00 PM",
  openGym: "Mon–Fri 5:00 AM–10:00 PM · Sat–Sun 6:00 AM–8:00 PM",
  recovery: "Mon–Fri 7:00 AM–9:00 PM · Sat–Sun 8:00 AM–7:00 PM",
  outdoor: "Daily 5:00 AM–6:30 PM",
};

/** Proposed class capacity by session type (shown as "12 places", never as spots left before opening). */
export const PROPOSED_CAPACITY = { station: 12, group: 16, foundations: 8, simulation: 20, run: 20, mobility: 12 } as const;

/** Proposed terms (pending legal review), shown on /membership/policies. */
export const PROPOSED_TERMS = [
  { label: "No-shows", value: "Two no-shows within 30 days pause online booking for 7 days." },
  { label: "Membership cancellation", value: "Monthly memberships end with 30 days' notice." },
  { label: "Membership freeze", value: "Freeze 1 to 3 months a year with 7 days' notice, at no fee." },
  { label: "Founding rate", value: "Leaving during the 6 founding months ends the founding rate." },
  { label: "Day passes", value: "Day passes are non-refundable but can be moved once to another date within 30 days." },
  { label: "If we cancel", value: "Full refund if BaseCamp cancels a class or event." },
];

/** Proposed participation ages and safety staffing. */
export const PROPOSED_AGES = {
  training: "16 and older. Ages 13 to 15 only in Foundations, with a parent or guardian present.",
  recovery: "18 and older for the sauna and ice bath.",
};
export const PROPOSED_SAFETY_STAFF = "Every coach and recovery attendant will hold current first-aid and CPR certification before opening.";

/** Proposed recovery settings (BaseCamp's own; the general guidance on /facilities/recovery stays as published). */
export const PROPOSED_RECOVERY = [
  { label: "Sauna", value: "Up to 15 minutes a round, 2 to 3 rounds; 6 to 8 people at a time." },
  { label: "Ice bath", value: "10–15 °C, 1 to 3 minutes a round; 4 to 6 people at a time." },
  { label: "Booked slot", value: "45 minutes per visit, with an attendant on the recovery level." },
];

/** Proposed first camp dates and places (camps stay enquiry only). */
export const PROPOSED_CAMPS = {
  weekend: "Sat 15 – Sun 16 May 2027",
  immersive: "Mon 7 – Fri 11 June 2027",
  places: 16,
};

/**
 * Proposed race details (4 Dec 2026), one page each at /schedule/events/<slug>. Titles and descriptions stay in
 * src/content/defaults.ts schedule.events (matched by `eventId`); the words on the page are in
 * src/i18n/ui-sections/races.ts. Times are 24-hour Asia/Manila; prices in pesos (members enter free; non-members pay
 * the weekend day pass, as the events list says).
 */
export type RaceRepeat = "once" | "first-sunday" | "last-saturday";
export type ProposedRace = {
  slug: string; eventId: string; first: string; repeat: RaceRepeat; start: string; end: string;
  places: number; heats?: { count: number; size: number }; team?: { min: number; max: number; teams: number };
  memberPrice: number; nonMemberPrice: number;
};
export const PROPOSED_RACES: readonly ProposedRace[] = [
  { slug: "opening-race", eventId: "opening-race", first: "2027-03-27", repeat: "once", start: "07:00", end: "12:00", places: 80, heats: { count: 4, size: 20 }, memberPrice: 0, nonMemberPrice: 800 },
  { slug: "monthly-time-trial", eventId: "monthly-time-trial", first: "2027-04-04", repeat: "first-sunday", start: "07:00", end: "09:00", places: 20, memberPrice: 0, nonMemberPrice: 800 },
  { slug: "night-games", eventId: "night-games", first: "2027-04-24", repeat: "last-saturday", start: "18:00", end: "21:00", places: 40, team: { min: 2, max: 4, teams: 10 }, memberPrice: 0, nonMemberPrice: 800 },
];

const isoOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** The race's next `count` dates (YYYY-MM-DD) from its first date: one for a one-off race, monthly otherwise. */
export function raceDates(race: ProposedRace, count = 4): string[] {
  if (race.repeat === "once") return [race.first];
  const [y, m] = race.first.split("-").map(Number);
  return Array.from({ length: count }, (_, i) => {
    if (race.repeat === "first-sunday") {
      const d = new Date(y, m - 1 + i, 1);
      d.setDate(1 + ((7 - d.getDay()) % 7));
      return isoOf(d);
    }
    const d = new Date(y, m + i, 0); // last day of the month
    d.setDate(d.getDate() - ((d.getDay() + 1) % 7));
    return isoOf(d);
  });
}
