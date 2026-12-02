// Static visit copy (spec §C.5, deck pp.53–58, 66). Editable data: `whyCamsur`, `settings.contact`, pricing group `camps`.
// Stage 3 (§1): /visit = getting there + map; /visit/camps = camps + pricing; /visit/why-camsur = destination reasons + lake training.
import type { Availability } from "@/content/types";

/** `ownerPending`: written but not shown until the owner confirms the partner can be named publicly.
 *  `transfer`: an airport-to-Pili transfer option, listed on /visit/getting-here. */
export type VisitItem = { title: string; body?: string; availability?: Availability; ownerPending?: boolean; transfer?: boolean };

// ---------- /visit (overview) ----------
export const VISIT_META = {
  title: "Visit",
  description: "Plan your visit to BaseCamp CamSur in Pili, Camarines Sur: address, map, and directions, with flights to Naga or Legazpi, car rental, and van transfers. Accessible from Manila.",
};

export const VISIT_HERO = {
  title: "Come train with us.",
  intro: "BaseCamp CamSur is in Pili, Camarines Sur, accessible from Manila. Here's how to find us.",
  image: "/images/programs/generated/endurance.webp",
  imageAlt: "Athlete running on a curved treadmill in the open-air gym with mountains behind",
};

export const VISIT_GLANCE = {
  summary: "Fly into Naga or Legazpi.\nDrive to Pili.\nTrain at BaseCamp.",
};

export const GETTING_THERE = {
  eyebrow: "Getting there",
  title: "Find BaseCamp.",
  directionsLabel: "Get directions",
  line: "Accessible from Manila.",
  airports: "Naga or Legazpi",
  /** Link from /visit to /visit/getting-here. */
  hereLabel: "Getting here and trip costs",
  options: [
    { title: "Flights to Naga or Legazpi", body: "Airlines fly to both airports." },
    { title: "Car rental", body: "Car rental services.", transfer: true },
    { title: "Van transfers", body: "Van transfer operators.", transfer: true },
    { title: "Villa Del Rey shuttle", body: "Shuttle between Villa Del Rey, our partner stay, and BaseCamp for camp guests. Times are confirmed with your camp booking.", transfer: true },
  ] satisfies VisitItem[] as VisitItem[],
};

export const VISIT_CTA = { eyebrow: "Plan your visit" };

// ---------- /visit/why-camsur ----------
export const WHY_META = {
  title: "Why CamSur",
  description: "Train year-round in Camarines Sur, with freshwater lakes, forest trails, and mountain terrain.",
};

export const WHY_HERO = {
  title: "Train where nature pushes back.",
  intro: "Lakes, forest, and mountains, not beaches.",
  image: "/images/visit/generated/why-camsur-basecamp-community.webp",
  imageAlt: "Athletes and visitors gathering inside the BaseCamp CamSur cafeteria and lounge",
};

export const WHY_GLANCE = {
  summary: "Freshwater, not beach.\nTraining all year.\nConditioning on the lake.",
  eyebrow: "Why CamSur",
};

export const WHY_STATS_INTRO = "CamSur combines reliable outdoor conditions, freshwater training, mountain terrain, and practical access through nearby regional airports.";

/** Four reasons as big words with a concise explanation of the training benefit. */
export const WHY_STATS = [
  { value: "365", label: "Train outdoors throughout the year, with warm weather and long usable training days." },
  { value: "Lakes", label: "Freshwater supports open-water swimming, paddling, wakeboarding, and low-impact conditioning." },
  { value: "Cooler", label: "Calmer mornings and mountain air make longer endurance sessions more comfortable." },
  { value: "Nearby", label: "Fly through Naga or Legazpi, then continue by road to BaseCamp in Pili." },
];

/** Three concise reasons to choose CamSur. */
export const WHY_CONTRAST = {
  eyebrow: "Why it works",
  title: "Built for training.",
  intro: "The landscape adds useful training variety without pulling athletes far away from BaseCamp.",
  items: [
    { title: "Freshwater", body: "Calm inland water creates a controlled setting for open-water swims, paddle sessions, and recovery days." },
    { title: "Mountains", body: "Nearby trails and sustained climbs add elevation, technical terrain, and aerobic variety to every camp." },
    { title: "Year-round", body: "CamSur's tropical climate keeps outdoor sessions practical across the seasons, from sunrise conditioning to evening runs." },
  ],
};

// ---------- /visit/camps ----------
export const CAMPS_META = {
  title: "Camps & Trips",
  description: "Phase 2 camp concepts and group-trip inquiries at BaseCamp CamSur. Dates, facilitators, providers and final inclusions are TBC.",
};

export const CAMPS_HERO = {
  title: "Train hard. Stay longer.",
  intro: "Phase 2 camp concepts for groups. Inquiry only; dates, facilitators, providers and final inclusions are TBC.",
  image: "/images/visit/generated/camps-and-trips-arrival.webp",
  imageAlt: "Training camp guests arriving with travel bags and meeting their coach",
};

export const CAMPS_GLANCE = {
  summary: "Phase 2 concepts.\nInquiry only.\nDetails TBC.",
};

/** Why camp at BaseCamp (phase 2, inquiry only): the class-page step layout, one photo per benefit. */
export const CAMPS = {
  eyebrow: "Why camp at BaseCamp · 4 benefits",
  title: "More than a training trip.",
  caption: "BaseCamp camps & trips · Phase 2 inquiry",
  benefits: [
    { title: "Programme confirmed first", body: "Training format, facilitator, dates and final inclusions are confirmed before a booking is accepted.", image: "/images/visit/generated/basecamp-camp-group.webp" },
    { title: "Recovery access by package", body: "Launch sauna or ice-bath access may be included; any other therapies and providers remain TBC.", image: "/images/facilities/2F Plunge.webp" },
    { title: "CamSur on your doorstep", body: "Trails, mountains, and fresh water close to camp.", image: "/images/visit/generated/why-camsur-lake-training.webp" },
    { title: "Train as one crew", body: "Train, eat, and stay together with your group.", image: "/images/membership/generated/founding-members-community.webp" },
  ],
  flowEyebrow: "The camp experience",
  flowTitle: "Train. Explore. Recover.",
  flowNote: "Illustrative Phase 2 flow only. The final itinerary and facilitator are confirmed for each inquiry.",
  flow: [
    { value: "Arrive", label: "Meet the confirmed camp contact and settle in." },
    { value: "Train", label: "Follow the confirmed group session plan." },
    { value: "Explore", label: "Run trails and swim fresh water." },
    { value: "Recover", label: "Use the recovery access confirmed in your package." },
  ],
};

export const CAMPS_CTA = { eyebrow: "Camps & trips" };

// Package page (benchmark: who it is for → packages → comparison → what every package shares → dates → request).
// Package names, lengths, prices, features and status come from pricing group `camps` (admin › Pricing): nothing
// here adds a price, a date or a number of places.
export const CAMPS_WHO = {
  eyebrow: "Who it's for",
  title: "Who camps are for.",
  intro: "For athletes who travel and teams who train together.",
  items: [
    { title: "Traveling athletes", body: "Register interest in a Phase 2 weekend or five-day concept; dates and facilitator are TBC." },
    { title: "Race-focused athletes", body: "Ask about HYROX-style clinic or technique-workshop concepts; final format is TBC." },
    { title: "Local athletes", body: "Training-only weekend camps for athletes who do not need a room." },
    { title: "Teams and clubs", body: "Train, eat, and stay together with your group." },
  ] satisfies VisitItem[],
  groupsLabel: "Bringing a group? See groups & teams",
};

/** Comparison table of the camp packages: one column per package, all values from pricing content. */
export const CAMPS_COMPARE = {
  eyebrow: "Compare",
  title: "Side by side.",
  intro: "Every approved package price in one table. Dates and availability are confirmed by the team.",
  caption: "Camp packages compared",
  length: "Length",
  price: "Price",
  usd: "In US$ (approx.)",
  included: "What's included",
  status: "Status",
  notListed: "Not listed",
};

/** Kept for data compatibility; the page labels every package directly as a Phase 2 inquiry. */
export const CAMPS_INCLUDED = {
  eyebrow: "Every package",
  title: "Confirmed before booking.",
  intro: "Dates, facilitator, providers and final inclusions are supplied in the response to each inquiry.",
};

// ---------- /visit/getting-here ----------
export const GETTING_HERE_META = {
  title: "Getting here",
  description: "How to reach BaseCamp CamSur in Pili, Camarines Sur: fly into Naga or Legazpi, continue by car rental or van transfer, and plan your trip cost.",
};

export const GETTING_HERE_HERO = {
  title: "Getting to Pili.",
  intro: "Fly into Naga or Legazpi, then continue by road to BaseCamp.",
  image: "/images/visit/generated/camps-and-trips-arrival.webp",
  imageAlt: "Training camp guests arriving with travel bags and meeting their coach",
};

export const GETTING_HERE_GLANCE = {
  summary: "Two airports.\nBy road to Pili.\nPlan your trip cost.",
};

/** Drive times are not set yet: each airport shows `driveLabel` with the "to be confirmed" pill. */
export const GETTING_HERE_AIRPORTS = {
  eyebrow: "Airports",
  title: "Fly into Naga or Legazpi.",
  intro: "Airlines fly to both airports. From either one, continue by road to BaseCamp in Pili.",
  driveLabel: "Drive time to Pili",
  items: [
    { title: "Naga", body: "Fly into Naga, then continue by road to BaseCamp in Pili." },
    { title: "Legazpi", body: "Fly into Legazpi, then continue by road to BaseCamp in Pili." },
  ] satisfies VisitItem[],
};

/** The transfer options themselves are GETTING_THERE.options with `transfer` (owner-pending ones stay hidden). */
export const GETTING_HERE_TRANSFERS = {
  eyebrow: "From the airport",
  title: "Choose your transfer.",
  intro: "Prices and booking details for each option are confirmed before opening.",
};

/** Trip-cost checklist. Only "training" (pricing group `day-passes`) and "camps" (pricing group `camps`) show a
 *  price, the lowest listed one; every other row reads "To be confirmed" until the owner sets it. */
export const TRIP_COST = {
  eyebrow: "Trip cost",
  title: "What a trip costs.",
  intro: "What we can price today, and what is still to be confirmed.",
  caption: "Trip cost checklist",
  itemLabel: "Cost",
  detailLabel: "What it covers",
  priceLabel: "Price",
  note: "Training shows the lowest published drop-in or day-pass rate; camps show the lowest published camp-package rate. The other travel costs are confirmed before opening.",
  pricesLink: "See drop-in and day-pass prices",
  campsLink: "See camp packages",
  rows: [
    { id: "flights", title: "Flights to Naga or Legazpi", note: "Depends on the airline and travel date." },
    { id: "transfer", title: "Airport transfer to Pili", note: "Car rental or van transfer." },
    { id: "local", title: "Getting around Pili", note: "Local transport between your stay and BaseCamp." },
    { id: "stay", title: "Accommodation", note: "Villa Del Rey, our partner stay, included in the all-inclusive camp package." },
    { id: "meals", title: "Meals", note: "Included in the all-inclusive camp package." },
    { id: "training", title: "Training at BaseCamp", note: "Drop-ins and day passes." },
    { id: "camps", title: "Camp packages", note: "Training, with stay and meals in some packages." },
  ],
};
