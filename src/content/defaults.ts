// Default site content (spec §B.5–§B.13b). Copy is taken verbatim from the spec/deck.
// Admin edits are stored per section and merged over these defaults (see merge.ts).
import type {
  Availability, PriceGroup, PriceItem, Programme, ProgrammeSpace, SiteContent, TimetableSlot, Weekday,
} from "./types";
import { FEATURED_PROGRAMMES } from "@/data/featured-programmes";
import { PROPOSED_CAPACITY, PROPOSED_HOURS_SUMMARY } from "@/data/proposed";

const P = "/images/programs";
const G = "/images/programs/generated";
const F = "/images/facilities";

// ---------- helpers ----------
type ItemInput = Partial<Omit<PriceItem, "id" | "name" | "price">> & { availability?: Availability };
function item(id: string, name: string, min: number | null, max: number | null, rest: ItemInput, fallback: Availability): PriceItem {
  return {
    id, name, price: min == null ? null : { min, max },
    unit: "", usd: "", perUnit: "", validity: "", description: "", features: [], featured: false, badge: "", visible: true,
    ...rest,
    availability: rest.availability ?? fallback,
  };
}
function group(id: string, anchor: string, title: string, audience: PriceGroup["audience"], availability: Availability, items: [string, string, number | null, number | null, ItemInput][], intro = ""): PriceGroup {
  return { id, anchor, title, intro, audience, items: items.map(([i, n, min, max, rest]) => item(i, n, min, max, rest, availability)) };
}

const space = {
  arrival: { label: "Arrival & welcome", anchor: "arrival" },
  training: { label: "Training zones", anchor: "training-zones" },
  running: { label: "Running loop", anchor: "running-loop" },
  recovery: { label: "Recovery", anchor: "recovery" },
  social: { label: "Social & lounge", anchor: "social-lounge" },
} satisfies Record<string, ProgrammeSpace>;

// PROPOSED week (2 Dec 2026, for the owner's sign-off): a fixed timetable inside the proposed staffed hours
// (src/data/proposed.ts). Status stays "tba" so every card reads "Proposed" until the owner opens sessions in the admin.
// Capacity is the proposed class size, shown as places (never spots left) before opening. Coach stays TBA.
const C = PROPOSED_CAPACITY;
const WEEK: [Weekday, string, string, TimetableSlot["category"], string, number][] = [
  ["Mon", "6:00–7:00 AM", "CrossFit-style group class", "sunrise", "crossfit-group", C.group],
  ["Mon", "7:15–8:00 AM", "Foundations on-ramp", "class", "foundations", C.foundations],
  ["Mon", "5:00–6:00 PM", "HYROX-style stations: SkiErg & Rowing", "evening", "hyrox", C.station],
  ["Mon", "6:30–7:30 PM", "CrossFit-style group class", "evening", "crossfit-group", C.group],
  ["Tue", "6:00–7:00 AM", "HYROX-style stations: Sled Push & Sled Pull", "sunrise", "hyrox", C.station],
  ["Tue", "5:30–6:15 PM", "Run club: outdoor loop", "evening", "outdoor-running", C.run],
  ["Tue", "6:30–7:30 PM", "Strength & conditioning", "evening", "commercial-gym", C.group],
  ["Wed", "6:00–7:00 AM", "CrossFit-style group class", "sunrise", "crossfit-group", C.group],
  ["Wed", "7:15–8:00 AM", "Foundations on-ramp", "class", "foundations", C.foundations],
  ["Wed", "5:00–6:00 PM", "HYROX-style stations: Burpee Broad Jumps & Wall Balls", "evening", "hyrox", C.station],
  ["Wed", "6:30–7:30 PM", "CrossFit-style group class", "evening", "crossfit-group", C.group],
  ["Thu", "6:00–7:00 AM", "HYROX-style stations: Farmer's Carry & Sandbag Lunges", "sunrise", "hyrox", C.station],
  ["Thu", "5:30–6:15 PM", "Run club: outdoor loop", "evening", "outdoor-running", C.run],
  ["Thu", "6:30–7:30 PM", "Strength & conditioning", "evening", "commercial-gym", C.group],
  ["Fri", "6:00–7:00 AM", "CrossFit-style group class", "sunrise", "crossfit-group", C.group],
  ["Fri", "5:00–5:45 PM", "Foundations on-ramp", "class", "foundations", C.foundations],
  ["Fri", "7:00–8:00 PM", "Friday Night Lights (CrossFit-style)", "night", "crossfit-group", C.group],
  ["Sat", "7:00–8:00 AM", "HYROX-style simulation: all 8 stations", "sunrise", "hyrox", C.simulation],
  ["Sat", "8:30–9:30 AM", "CrossFit-style group class", "class", "crossfit-group", C.group],
  ["Sat", "10:00–10:45 AM", "Foundations on-ramp", "class", "foundations", C.foundations],
  ["Sun", "7:00–8:00 AM", "Run club: outdoor loop", "sunrise", "outdoor-running", C.run],
  ["Sun", "8:30–9:30 AM", "HYROX-style stations: open practice", "class", "hyrox", C.station],
  ["Sun", "10:00–10:45 AM", "Stretch & mobility deck", "recovery", "mobility-deck", C.mobility],
];
const timetable: TimetableSlot[] = WEEK.map(([day, time, title, category, programmeSlug, capacity], i) => ({
  id: `${day.toLowerCase()}-${i + 1}`, day, time, title, category, programmeSlug, capacity, status: "tba",
}));

const dayRhythm = [
  { id: "morning", title: "Morning classes", body: "Sunrise sessions before the heat." },
  { id: "open-gym", title: "Open gym periods", body: "Structured independence for serious athletes." },
  { id: "private", title: "Planned appointments", body: "Provider-led services and exact times remain TBC." },
  { id: "evening", title: "Evening programming", body: "Classes and night training under lights." },
];

const programmes: Programme[] = [
  {
    slug: "crossfit-group", title: "CrossFit-style group training", group: "core", availability: "at-launch", image: `${G}/functional-training.webp`,
    audiences: ["local", "beginner", "traveller", "competitor"], level: "All levels: every session is scaled", format: "Coached group class", interest: "membership-local", bookable: true,
    summary: "Coached group sessions in outdoor and semi-covered zones for all weather conditions.",
    whatToExpect: "Constantly varied functional movements at high intensity. Coaches scale every movement and load so you can choose the right session for your level.",
    whoFor: ["Local athletes training 4–6 sessions a week", "New members after the Foundations on-ramp", "Visitors who want a coached session"],
    outcomes: ["Strength measure", "VO2 measure", "Body-composition measure"],
    spaces: [space.training, space.running],
  },
  {
    slug: "hyrox", title: "HYROX-style training zone", group: "core", availability: "at-launch", image: `${G}/endurance.webp`,
    audiences: ["competitor", "local", "traveller"], level: "Intermediate+ (scalable)", format: "Coached group & open training", interest: "hyrox", bookable: true,
    summary: "Dedicated space with sleds, running loops, and competition-standard stations.",
    whatToExpect: "Structured preparation cycles for hybrid fitness competitions: functional strength stations combined with running and endurance work.",
    whoFor: ["Athletes preparing for HYROX-style races", "Hybrid athletes building an engine"],
    outcomes: ["HYROX-style race time", "VO2 measure"],
    spaces: [space.training, space.running],
  },
  {
    slug: "open-gym", title: "Open gym / athlete hours", group: "core", availability: "at-launch", image: `${G}/strength-conditioning.webp`,
    audiences: ["local", "competitor", "traveller"], level: "Experienced athletes", format: "Self-directed", interest: "drop-in", bookable: true,
    summary: "For serious individuals who prefer structured independence.",
    whatToExpect: "Open access to rigs, platforms, cardio and strength equipment during staffed hours to run your own program.",
    whoFor: ["Athletes following their own program", "Travelers keeping their training on track"],
    outcomes: ["Strength measure"],
    spaces: [space.training],
  },
  {
    slug: "commercial-gym", title: "Commercial gym", group: "core", availability: "at-launch", image: `${P}/program-strength.webp`,
    audiences: ["local", "traveller"], level: "All levels", format: "Self-directed", interest: "drop-in", bookable: true,
    summary: "Traditional strength equipment, cardio machines, and accessory zones for aesthetics, physique and individual programming.",
    whatToExpect: "Bodybuilding and traditional gym training alongside functional fitness.",
    whoFor: ["Bodybuilding and physique athletes", "Traditional gym-goers"],
    outcomes: ["Strength measure", "Body-composition measure"],
    spaces: [space.training],
  },
  {
    slug: "outdoor-running", title: "Outdoor training & running loop", group: "core", availability: "at-launch", image: `${P}/program-endurance.webp`,
    audiences: ["local", "traveller", "competitor"], level: "All levels", format: "Coached & self-directed", interest: "membership-local", bookable: true,
    summary: "673 square meters of outdoor training space plus a continuous running loop integrated with nature.",
    whatToExpect: "Sprint work, sled pushes, carries and large-group programming under tropical conditions, on varying terrain.",
    whoFor: ["Runners and endurance athletes", "Anyone who would rather train outdoors than in a mall gym"],
    outcomes: ["VO2 measure", "Stress + HRV check-in"],
    spaces: [space.training, space.running],
  },
  {
    slug: "foundations", title: "Foundations on-ramp", group: "core", availability: "at-launch", image: `${G}/personal-coaching.webp`,
    audiences: ["beginner"], level: "Beginner", format: "Small-group foundation course", interest: "membership-local", bookable: true,
    summary: "A foundation course for new members. Everyone is welcome.",
    whatToExpect: "We teach the core movements, track your completion, assess readiness, and move you into regular classes when you're ready. Trial class details are announced at launch.",
    whoFor: ["Fitness newcomers", "Anyone returning to training"],
    outcomes: ["Mobility + strength baseline"],
    spaces: [space.training, space.arrival],
  },
  {
    slug: "ice-sauna", title: "Ice bath + sauna", group: "wellness", availability: "at-launch", image: `${P}/program-recovery.webp`,
    audiences: ["recovery", "local", "traveller"], level: "All levels", format: "Self-guided recovery", interest: "recovery", bookable: true,
    summary: "Ice bath and sauna infrastructure, separated from training intensity.",
    whatToExpect: "Contrast protocols moving from cold plunge to heat to rest. Make recovery systematic, not ad hoc.",
    whoFor: ["Anyone training hard", "Camp and day-pass visitors"],
    outcomes: ["Stress + HRV check-in", "Sleep-quality notes"],
    spaces: [space.recovery],
  },
  {
    slug: "mobility-deck", title: "Stretch & mobility deck", group: "wellness", availability: "at-launch", image: `${G}/recovery-mobility.webp`,
    audiences: ["recovery", "beginner", "local"], level: "All levels", format: "Open & guided", interest: "recovery", bookable: true,
    summary: "A dedicated deck for stretching, mobility work, and recovery protocols.",
    whatToExpect: "Foam rollers, massage guns, resistance bands, mats, and yoga props.",
    whoFor: ["Every athlete, every day"],
    outcomes: ["Mobility + strength baseline"],
    spaces: [space.recovery],
  },
  {
    slug: "massage-physio", title: "Massage & physio", group: "wellness", availability: "planned", image: `${P}/program-coaching.webp`,
    audiences: ["recovery", "competitor"], level: "By appointment", format: "1:1 (planned provider)", interest: "recovery", bookable: false,
    summary: "Planned massage and physiotherapy appointments, subject to confirmed providers.",
    whatToExpect: "Provider details will be confirmed before requests open.",
    whoFor: ["Athletes managing training load", "Camp participants"],
    outcomes: [],
    spaces: [space.recovery],
  },
  {
    slug: "therapy-zones", title: "Therapy zones", group: "wellness", availability: "at-launch", image: `${F}/facility-detail.jpg`,
    audiences: ["recovery"], level: "All levels", format: "Self-guided", interest: "recovery", bookable: false,
    summary: "Diverse therapy zones for recovery between sessions.",
    whatToExpect: "Recovery treated as core programming, not an optional extra.",
    whoFor: ["Anyone training hard"],
    outcomes: ["Stress + HRV check-in"],
    spaces: [space.recovery],
  },
  {
    slug: "wellness-consults", title: "Nutrition & mental performance consults", group: "wellness", availability: "planned", image: `${G}/personal-coaching.webp`,
    audiences: ["competitor", "recovery"], level: "All levels", format: "1:1 by request (planned provider)", interest: "recovery", bookable: false,
    summary: "Planned nutrition and mental-performance consultations, subject to confirmed providers.",
    whatToExpect: "Provider details will be confirmed before requests open.",
    whoFor: ["Athletes preparing for competition", "Camp participants"],
    outcomes: [],
    spaces: [space.social],
  },
  {
    slug: "yoga-breathwork", title: "Yoga & breathwork sessions", group: "phase-2", availability: "phase-2", image: `${G}/recovery-mobility.webp`,
    audiences: ["recovery", "beginner"], level: "All levels", format: "Group class", interest: "yoga", bookable: false,
    summary: "Yoga, mobility and mind-body practices that complement high-intensity training.",
    whatToExpect: "Scheduled yoga and breathwork classes.",
    whoFor: ["Athletes who want to move better", "Anyone new to training"],
    outcomes: ["Stress + HRV check-in", "Sleep-quality notes"],
    spaces: [space.social],
  },
  {
    slug: "weekend-camps", title: "Weekend intensive training camps", group: "phase-2", availability: "phase-2", image: `${F}/facility-aerial.jpg`,
    audiences: ["traveller", "competitor", "corporate"], level: "Intermediate+", format: "Multi-day camp", interest: "training-camp", bookable: false,
    summary: "Immersive multi-day experiences with accommodation and full programming.",
    whatToExpect: "Escape the city, train intensely, recover properly.",
    whoFor: ["Manila weekenders", "Coaches bringing their communities"],
    outcomes: ["Strength measure", "HYROX-style race time"],
    spaces: [space.training, space.recovery],
  },
];

const pricingGroups: PriceGroup[] = [
  group("memberships", "tiers", "Monthly memberships", "locals", "at-launch", [
    ["local-basic", "Local Basic", 2500, null, { unit: "/month", usd: "≈ US$43", badge: "Entry level", description: "Self-directed open-gym training during staffed hours, for budget-conscious members.", features: ["Unlimited open-gym access during staffed hours", "Self-directed training", "Entry-level option for budget-conscious members", "Scheduled group classes not included"] }],
    ["athlete", "Athlete", 4500, null, { unit: "/month", usd: "≈ US$78", featured: true, badge: "Core tier · Recommended", description: "Our primary membership for serious local athletes.", features: ["All scheduled group classes", "Unlimited open-gym access", "Programming for serious local athletes", "Community-focused training program"] }],
    ["premium", "Premium", 7500, null, { unit: "/month", usd: "≈ US$129", badge: "All access", description: "Every scheduled class, open gym and monthly recovery credits.", features: ["All scheduled classes", "Unlimited open-gym access", "4 monthly recovery credits for sauna or ice-bath sessions at launch; planned therapies only after confirmation", "2 guest passes per month", "Priority booking", "Exclusive events"] }],
  ], "Published rates in Philippine pesos; inclusions and access windows are listed on each plan."),
  group("class-packs", "packs", "Class packs", "locals", "at-launch", [
    ["intro-5", "5-Class Intro Pack", 1900, null, { perUnit: "Php 380 per class", validity: "60-day validity", badge: "Trial members", description: "Designed for trial members: try classes before you commit." }],
    ["pack-10", "10-Class Pack", 3500, null, { perUnit: "Php 350 per class", validity: "90-day validity", badge: "Best value", description: "For semi-regular locals and short-term visitors." }],
  ]),
  group("day-passes", "day-passes", "Drop-ins & day passes", "travellers", "at-launch", [
    ["drop-in-standard", "Standard Drop-In", 450, 600, { unit: "per session", usd: "≈ US$8–$10", description: "One training session. Higher pricing may apply on weekends and peak tourist periods." }],
    ["day-pass-standard", "Standard Day Pass", 650, null, { unit: "per day", usd: "≈ US$11", description: "Gym access plus one scheduled class when available. For hotel guests and day travelers.", featured: true, badge: "Best for day travelers" }],
    ["day-pass-weekend", "Weekend Premium Pass", 800, null, { unit: "per day", usd: "≈ US$14", description: "Gym access plus one scheduled class when available on Saturdays, Sundays, and long weekends." }],
  ]),
  group("open-gym", "open-gym", "Open-gym-only passes", "both", "at-launch", [
    ["gym-day", "Day Pass", 300, null, { unit: "per day", usd: "≈ US$5", badge: "No classes", description: "Basic open-gym and equipment access." }],
    ["gym-week", "Weekly Pass", 1200, null, { unit: "per week", usd: "≈ US$21", badge: "No classes", description: "Unlimited open-gym access for seven consecutive days." }],
    ["gym-month", "Monthly Pass", 3500, null, { unit: "per month", usd: "≈ US$60", badge: "No classes", description: "Unlimited open-gym access during all operating hours, not only staffed hours (Local Basic covers staffed hours only)." }],
  ]),
  group("yoga", "yoga", "Yoga", "both", "phase-2", [
    ["yoga-single", "Single Yoga Class", 800, null, { unit: "per class", usd: "≈ US$14", description: "Any scheduled yoga class. For tourists and members trying yoga." }],
    ["yoga-5", "5-Class Yoga Pack", 3500, null, { perUnit: "Php 700 per class", validity: "90-day validity", description: "For semi-regular practitioners." }],
    ["yoga-10", "10-Class Yoga Pack", 6000, null, { perUnit: "Php 600 per class", validity: "120-day validity", badge: "Best yoga rate", description: "The best listed rate for regular attendees." }],
    ["yoga-addon", "Unlimited Yoga Add-On", 1000, null, { unit: "/month", badge: "Athlete & Premium", description: "Adds unlimited yoga classes to an Athlete or Premium membership." }],
  ], "Local Basic members buy yoga at single-class or pack rates."),
  group("recovery", "recovery-pricing", "Recovery services", "both", "at-launch", [
    ["sauna-ice", "Sauna or Ice Bath", 450, null, { unit: "per session", usd: "≈ US$8", description: "Single-use recovery-facility access, built for post-training recovery." }],
    ["massage-physio", "Sports Massage or Physiotherapy", 1200, 2500, { unit: "per 60-minute session", usd: "≈ US$21–$43", availability: "planned", description: "Planned provider service; provider to be confirmed." }],
    ["recovery-bundle", "Sauna / Ice-Bath Bundle", 2000, null, { unit: "for 5 sessions", perUnit: "Php 400 per session", badge: "Save Php 250 · 11%", description: "Five sessions that encourage regular recovery: Php 250 less than five single sessions (Php 2,250)." }],
  ]),
  group("advanced-recovery", "advanced-recovery", "Advanced recovery", "both", "planned", [
    ["cold-plunge", "Cold-Plunge Circuit", 600, null, { unit: "per session", usd: "≈ US$10", description: "Guided cold-plunge rotation with timed immersion and rest." }],
    ["contrast", "Contrast-Therapy Lanes", 750, null, { unit: "per session", usd: "≈ US$13", description: "Alternating hot and cold immersion with timed rest." }],
    ["compression", "Compression Boots", 400, null, { unit: "per 30 minutes", usd: "≈ US$7", description: "A 30-minute air-compression boot session." }],
    ["infrared", "Infrared Zones", 500, null, { unit: "per session", usd: "≈ US$9", availability: "at-launch", description: "Deep heat for relaxation." }],
    ["red-light", "Red-Light Therapy Bed", 1200, null, { unit: "per session", usd: "≈ US$21", description: "A full-body LED light session." }],
    ["hyperbaric", "Hyperbaric Oxygen", 3500, null, { unit: "per session", usd: "≈ US$60", description: "A pressurized oxygen session; health screening is required." }],
    ["cryo", "Cryotherapy Chamber", 1500, null, { unit: "per session", usd: "≈ US$26", description: "Whole-body exposure to ultra-cold temperatures; health screening is required." }],
  ]),
  group("optimisation", "advanced-recovery", "Mind-body & performance", "both", "planned", [
    ["mobility", "Mobility Studio", 800, null, { unit: "per session", usd: "≈ US$14", description: "Guided or self-directed mobility work using specialist equipment." }],
    ["breathwork", "Breathwork Workshop", 950, null, { unit: "per workshop", usd: "≈ US$16", description: "A guided breathing workshop." }],
    ["sleep", "Sleep-Lab Consultation", 2000, null, { unit: "per consultation", usd: "≈ US$34", description: "A consultation about sleep habits and tracking options." }],
    ["nad", "NAD+ Music Therapy", 2800, null, { unit: "per experience", usd: "≈ US$48", description: "A planned IV NAD+ session with curated soundscapes; health screening is required." }],
  ]),
  group("camps", "camps-pricing", "Training camps & premium experiences", "travellers", "phase-2", [
    ["camp-day-workshop", "Day Workshop or Clinic", 3500, 6000, { unit: "per person", usd: "≈ US$60–$105", badge: "Single day", description: "Phase 2 HYROX-style clinic or technique-workshop concept; inquiry only.", features: ["Session plan confirmed before booking", "Facilitator to be confirmed", "Any assessment is included only if confirmed"] }],
    ["camp-weekend-training", "Weekend Camp · Training Only", 7500, 12000, { unit: "per person", usd: "≈ US$130–$205", badge: "2 days · 1 night", description: "Phase 2 training-only camp concept; inquiry only.", features: ["Training format to be confirmed", "Facilitator to be confirmed", "Accommodation not included"] }],
    ["camp-weekend-all-inclusive", "Weekend Camp · All-Inclusive", 18000, 35000, { unit: "per person", usd: "≈ US$310–$600", badge: "2 days · 1 night", featured: true, description: "Phase 2 training, stay and meal concept; inquiry only.", features: ["Training format to be confirmed", "Stay at Villa Del Rey, our partner stay", "Meal provider and inclusions to be confirmed"] }],
    ["camp-week-immersive", "Five-Day Immersive", 60000, 120000, { unit: "per person", usd: "≈ US$1,035–$2,070", badge: "5 days", description: "Phase 2 five-day concept; pricing varies with confirmed accommodation and inclusions.", features: ["Training format to be confirmed", "Stay at Villa Del Rey available, with the partner shuttle", "Facilitator and final inclusions to be confirmed"] }],
  ], "Book 60+ days ahead for a 20% early-booking discount. Inquiry only."),
  group("corporate", "corporate", "Corporate bookings", "both", "at-launch", [
    ["corporate-groups", "Corporate & Team Bookings", null, null, { description: "Team-building experiences, group training rates and wellness off-sites with customized programming." }],
  ]),
];

const planned = "planned" as const;

export const DEFAULT_CONTENT: SiteContent = {
  // ---------- settings (§B.5) ----------
  settings: {
    launchPhase: "pre-launch",
    openingDate: "",
    contact: {
      addressLines: ["Capitol Complex, Pili, 4418", "Camarines Sur"], phoneDisplay: "0918-905-1234", phoneE164: "+639189051234",
      email: "basecampcamsur@gmail.com", hours: PROPOSED_HOURS_SUMMARY, mapsQuery: "13.5961519,123.2456914", googleReviewsUrl: "",
    },
    socials: [
      { platform: "Instagram", url: "https://www.instagram.com/basecampcamsur/", handle: "@basecampcamsur" },
      { platform: "Facebook", url: "https://www.facebook.com/basecampcamsur", handle: "basecampcamsur" },
      { platform: "X", url: "https://x.com/basecampcamsur", handle: "@basecampcamsur" },
      { platform: "TikTok", url: "", handle: "@basecampcamsurph" },
      { platform: "YouTube", url: "", handle: "" },
    ],
    founding: {
      enabled: true, title: "Founding members",
      summary: "Limited to the first 100 founding members: 30% off for your first six months.",
      // Approved: Athlete at Php 3,150/month against the Php 4,500 standard (30% off), capped at 100 members.
      tierId: "athlete", price: 3150,
      benefits: [
        "Founding rate: 30% off for your first six months",
        "Priority access to camps, workshops, and special events",
        "Founding-community recognition",
        "An exclusive launch event",
      ],
      cap: 100, claimed: 0, showCounter: true, expiresOn: "", ctaLabel: "Become an early member",
    },
    exchangeRate: 58,
    bookingWidgetUrl: "",
  },

  // ---------- home (§B.13b) ----------
  home: {
    rhythm: {
      eyebrow: "Ways to train", title: "Find your\ntraining rhythm.",
      intro: "Morning classes, open gym periods, private sessions, and evening programming: choose the path that fits how you train.",
      paths: [
        { id: "local", title: "Local athlete", who: "CamSur & Bicol", cadence: "4–6 sessions a week", offer: "Monthly memberships & class packs", body: "Community connection and expert coaching, every week.", link: { label: "See memberships", href: "/membership#tiers" } },
        { id: "manila", title: "Manila & domestic traveler", who: "Weekend escapes", cadence: "Weekends, 3D/2N camps or 1-week programs", offer: "Camp packages, drop-ins & weekly passes", body: "Escape the city, train intensely, recover properly.", link: { label: "Explore camps", href: "/visit/camps" } },
        { id: "international", title: "International sports tourist", who: "Southeast Asia & beyond", cadence: "Multi-day stays", offer: "Multi-day packages", body: "Story-worthy adventure combined with serious training.", link: { label: "Plan your trip", href: "/visit" } },
      ],
      dayRhythm,
      linkLabel: "Explore all programs",
    },
    completeSystem: {
      enabled: true, eyebrow: "The complete system", title: "Train. Transform. Thrive.",
      intro: "This isn't three separate offerings: it's one integrated system where each element strengthens the others.",
      pillars: [
        { id: "train", name: "TRAIN", theme: "Performance", subtitle: "Strength & Engine", bullets: ["Functional fitness programming", "HYROX-style preparation", "Endurance conditioning", "Competition training"], link: { label: "Explore classes", href: "/classes" } },
        { id: "transform", name: "TRANSFORM", theme: "Recovery", subtitle: "Wellness & Longevity", bullets: ["Contrast therapy protocols", "Massage & bodywork", "Diverse therapy zones", "Mobility work"], link: { label: "Explore recovery", href: "/facilities/recovery" } },
        { id: "thrive", name: "THRIVE", theme: "Lifestyle", subtitle: "Community & Belonging", bullets: ["Social spaces & café", "Workshops & events", "Yoga & movement", "Long-term relationships"], link: { label: "Our story", href: "/about" } },
      ],
      closing: "Training, recovery, and community are planned as connected parts of the BaseCamp experience.",
    },
    stats: {
      enabled: true, title: "Built into the ground. Not just the brand.",
      intro: "Training spaces are deliberately open and visible: a training ecosystem where effort is celebrated and community is built through shared work.",
      image: `${F}/facility-background-a1-5-b.jpg`,
      items: [
        { id: "sqm", value: "673", label: "Square meters", detail: "Dedicated outdoor training facility" },
        { id: "zones", value: "3", label: "Distinct zones", detail: "CrossFit-style, strength and cardio areas" },
        { id: "floor", value: "2nd floor", label: "Wellness level", detail: "An entire floor dedicated to recovery" },
        { id: "modalities", value: "12", label: "Recovery modalities", detail: "A complete recovery ecosystem, phased in" },
      ],
      cta: { label: "Explore the facility", href: "/facilities" },
    },
    differentiators: {
      enabled: true, eyebrow: "Why BaseCamp", title: "Not a gym. Not a resort. A new category.",
      intro: "Southeast Asia's Performance Playground: goal-focused, but joyful.",
      items: [
        { id: "prove-results", title: "Track progress", body: "Planned: baseline testing on arrival and the same measurements before you leave.", link: { label: "Learn more", href: "/classes" }, availability: "planned" },
        { id: "recovery-forward", title: "Recovery-forward", body: "Recovery is planned alongside training, with dedicated time and space between harder sessions.", link: { label: "Learn more", href: "/facilities/recovery" }, availability: "at-launch" },
        { id: "own-the-night", title: "Own the night", body: "Weekly training under lights: Night Games, Friday Night Lights and night runs.", link: { label: "Learn more", href: "/schedule/events#competition" }, availability: "planned" },
        { id: "competition", title: "Constant competition", body: "There's always something to train for, always a leaderboard to climb, always a challenge to attempt.", link: { label: "Learn more", href: "/schedule/events#competition" }, availability: "planned" },
        { id: "food", title: "Performance food", body: "Filipino food isn't just delicious: it's performance fuel.", link: { label: "Learn more", href: "/facilities/lifestyle" }, availability: "planned" },
        { id: "multi-sport", title: "Multi-sport village", body: "A multi-sport training village with varied options across a longer stay.", link: { label: "Learn more", href: "/classes#workout-types" }, availability: "at-launch" },
      ],
    },
    afterDark: {
      enabled: true, eyebrow: "After dark", title: "Own the night.",
      body: "Lakefront lighting, music, and athletes training under the stars, away from the afternoon heat.",
      highlights: ["Night Games (HYROX-style) · weekly", "Friday Night Lights (CrossFit-style) · weekly", "Night runs · weekly"],
      image: `${P}/program-endurance.webp`,
      cta: { label: "See night programming", href: "/schedule/events#competition" },
    },
    recoveryTeaser: {
      enabled: true, eyebrow: "Transform", title: "Recovery is infrastructure.",
      body: "Recovery is planned as part of the facility, with dedicated spaces for cold, heat, mobility, and rest.",
      modalityIds: ["sauna", "infrared", "cold-plunge", "hyperbaric"],
      image: `${P}/program-recovery.webp`,
      cta: { label: "Explore recovery", href: "/facilities/recovery" },
    },
    dayFlow: {
      enabled: true, title: "A day at BaseCamp.",
      steps: [
        { id: "arrive", title: "Arrive & connect", body: "Arrive early, meet your people." },
        { id: "train", title: "Train with intention", body: "Planned sessions with final coaching details TBC." },
        { id: "recover", title: "Recover properly", body: "Cold, heat, mobility, rest." },
        { id: "refuel", title: "Refuel & socialize", body: "Performance food and long conversations." },
      ],
      quote: "The difference between a facility and a destination is dwell time. At BaseCamp, people don't rush in for a workout and leave: they arrive early, stay late, connect with others, and build relationships.",
    },
    pricingTeaser: {
      enabled: true, eyebrow: "Membership", title: "Transparent from day one.",
      intro: "No hidden information. Early members can use the published launch offers.",
      itemIds: ["local-basic", "athlete", "premium", "day-pass-standard", "drop-in-standard", "camp-day-workshop", "camp-week-immersive"],
      cta: { label: "See full pricing", href: "/membership" },
    },
    personas: {
      enabled: true, eyebrow: "Who it's for", title: "Athletes, beginners, and travelers.",
      items: [
        { id: "local", title: "Local fitness community", body: "CamSur residents seeking purpose-built training spaces and structured coaching.", link: { label: "Memberships", href: "/membership#tiers" } },
        { id: "domestic", title: "Domestic enthusiasts", body: "Filipino athletes from Manila and other cities seeking training destinations for weekends, training camps, and extended visits.", link: { label: "Camps & weekends", href: "/visit/camps" } },
        { id: "international", title: "International camps", body: "Global fitness communities organizing training camps and group trips.", link: { label: "Group camps", href: "/visit/camps" } },
        { id: "corporate", title: "Corporate wellness", body: "Companies seeking unique venues for team off-sites, leadership development, and wellness programming that actually engages participants.", link: { label: "Corporate off-sites", href: "/membership/price-guide#corporate" } },
        { id: "nomads", title: "Digital nomads", body: "Remote workers seeking locations that support both productivity and fitness, staying for extended periods.", link: { label: "Long stays", href: "/visit/camps#long-stays" } },
      ],
    },
    whyCamsur: { enabled: true, eyebrow: "Why CamSur", cta: { label: "Plan your visit", href: "/visit" } },
    founders: { enabled: true, eyebrow: "Founders' vision", cta: { label: "Read our story", href: "/about#founders" } },
    build: {
      enabled: true, eyebrow: "Built from the ground up", title: "Opening in CamSur.", intro: "The vision is clear. The execution is underway.",
      launchVideoUrl: "", liveTitle: "BaseCamp is live.", liveBody: "Doors are open. Request your first session today.", updatesShown: 3,
    },
    events: { enabled: true, eyebrow: "What's on", title: "Camps, workshops & events.", intro: "Reasons to engage now, and reasons to return.", count: 3, cta: { label: "Full calendar", href: "/schedule/events#events" } },
    social: { enabled: true },
    testimonials: { enabled: true, title: "From the community." },
    earlyAccess: {
      eyebrow: "Early access", title: "Train. Transform. Thrive.",
      body: "Join the early access list: early-member rates, exclusive updates, and priority access.",
      benefits: ["Early-member rates", "Exclusive build and opening updates", "Priority access to camps and events"],
      image: `${F}/facility-exterior.jpg`,
    },
  },

  // ---------- programmes (§B.8) ----------
  programmes: {
    intro: "Training at BaseCamp isn't about access to equipment: it's about professional programming, expert coaching, and an environment specifically designed to push performance forward.",
    tagline: "Not a niche: a new category.",
    featured: FEATURED_PROGRAMMES,
    disciplines: [
      { id: "functional", title: "Functional fitness programming", description: "CrossFit-style training with constantly varied functional movements performed at high intensity and building work capacity, across broad time and modal domains." },
      { id: "hyrox", title: "HYROX-style endurance", description: "Hybrid fitness programming combining functional strength with endurance cardio for competition preparation." },
      { id: "zones", title: "Indoor + outdoor training zones", description: "From climate-controlled functional training areas to expansive outdoor zones under tropical skies." },
      { id: "coaching", title: "Coaching-led, athlete-first design", description: "Every program run by experienced coaches who understand progressive overload, periodization, and individual athlete development." },
      { id: "commercial", title: "Commercial gym area", description: "Dedicated space for aesthetics and physique training, catering to bodybuilding and traditional gym-goers, alongside functional fitness programming." },
    ],
    programmes,
    formats: [
      { id: "daily-classes", title: "Daily Classes", description: "Group CrossFit-style sessions and open gym access for local community and members", image: `${G}/functional-training.webp`, href: "/schedule/timetable" },
      { id: "competition-prep", title: "Competition Prep", description: "Dedicated training tracks for athletes preparing for functional-fitness competitions", image: `${G}/strength-conditioning.webp`, href: "/classes" },
      { id: "hyrox-programmes", title: "HYROX-style Classes", description: "Structured preparation cycles for hybrid fitness competitions", image: `${G}/endurance.webp`, href: "/classes" },
      { id: "training-camps", title: "Training Camps", description: "Immersive multi-day experiences with accommodation and full programming", image: `${F}/facility-aerial.jpg`, href: "/visit/camps" },
      { id: "corporate-groups", title: "Corporate Groups", description: "Team-building and wellness off-sites with customized programming", image: `${G}/personal-coaching.webp`, href: "/membership/price-guide#corporate" },
      { id: "community-comps", title: "Community Comps", description: "Regular competitions and events building local engagement", image: `${P}/program-coaching.webp`, href: "/schedule/events#competition" },
    ],
    modalities: [
      { id: "crossfit", title: "CrossFit-style", description: "Olympic lifting, gymnastics, metabolic conditioning", category: "train", availability: "at-launch" },
      { id: "hyrox", title: "HYROX-style", description: "Hybrid endurance racing, functional fitness competition", category: "train", availability: "at-launch" },
      { id: "outdoor", title: "Outdoor Training", description: "Trail conditioning, terrain-based circuits", category: "outdoor", availability: "at-launch" },
      { id: "strength", title: "Strength", description: "Powerlifting, bodybuilding, hypertrophy training", category: "train", availability: "at-launch" },
      { id: "running", title: "Running", description: "Structured training, interval work, distance building", category: "outdoor", availability: "at-launch" },
      { id: "recovery", title: "Recovery", description: "Cold plunge, sauna, compression, mobility work", category: "recovery", availability: "at-launch" },
      { id: "yoga", title: "Yoga", description: "Mobility, flexibility, mindfulness practices", category: "mind-body", availability: "phase-2" },
      { id: "pilates", title: "Pilates", description: "Core strength, reformer work, stability training", category: "mind-body", availability: planned },
      { id: "dance", title: "Dance", description: "Conditioning through choreography, rhythm training", category: "mind-body", availability: planned },
      { id: "trail-running", title: "Trail Running", description: "Technical terrain, endurance building", category: "outdoor", availability: planned },
      { id: "paddle", title: "Paddle + Lake Sports", description: "SUP, kayaking, open water swimming", category: "outdoor", availability: planned },
      { id: "swimming", title: "Swimming", description: "Lap swimming, technique work, open water", category: "outdoor", availability: planned },
    ],
    fusion: [
      { id: "yoga-weightlifting", title: "Yoga + Weightlifting", description: "Morning mobility before afternoon strength; Yin yoga between heavy lifting days.", availability: planned },
      { id: "pilates-trail-running", title: "Pilates + Trail Running", description: "Core stability for runners, with reformer work for hips and ankles.", availability: planned },
      { id: "dance-hyrox", title: "Dance Conditioning + HYROX-style", description: "A rhythmic approach to serious conditioning for people new to CrossFit-style training.", availability: planned },
      { id: "sauna-meditation-journaling", title: "Sauna + Meditation + Journaling", description: "Heat, stillness and reflection in one session.", availability: planned },
      { id: "ice-breathwork-mobility", title: "Ice Bath + Breathwork + Mobility", description: "Breathing practice before the cold plunge, then mobility: an efficient 45-minute session.", availability: planned },
      { id: "barefoot-trail-nature", title: "Barefoot Trail Runs + Nature Therapy", description: "Grounding and forest-bathing principles on natural terrain.", availability: planned },
    ],
    signatureWorkouts: [
      { id: "lake-loop", title: "The Lake Loop", description: "Our signature loop run around the lake.", when: "Details at launch", availability: planned },
      { id: "camsur-crucible", title: "CamSur Crucible", description: "Our signature benchmark challenge.", when: "Details at launch", availability: planned },
      { id: "sunrise-strength", title: "Sunrise Strength", description: "Strength work at first light, before the heat.", when: "Early mornings", availability: planned },
      { id: "night-games", title: "Night Games", description: "HYROX-style competition under lights, with leaderboards.", when: "Monthly, after dark (proposed)", availability: planned },
    ],
    assessment: {
      availability: planned,
      promise: "Planned: baseline testing on arrival and the same measurements before you leave.",
      steps: [
        { id: "vo2-lactate", title: "VO2 Max + Lactate Testing", description: "Baseline aerobic capacity on arrival." },
        { id: "body-composition", title: "Body Composition Analysis", description: "InBody scanning, with weekly scans on longer stays." },
        { id: "mobility-strength", title: "Mobility + Strength Baseline", description: "Functional movement screening and grip strength." },
        { id: "sleep-diagnostics", title: "Sleep Diagnostics", description: "Understand how you recover." },
        { id: "checkout", title: "Checkout Reassessment", description: "Planned: repeat the same measurements before departure and share the results." },
      ],
      categories: ["Strength", "HYROX-style time", "VO2", "Body composition", "Stress + HRV", "Sleep quality"],
    },
  },

  // ---------- recovery (§B.9) ----------
  recovery: {
    intro: "BaseCamp CamSur plans a phased recovery menu covering heat, cold, compression, mobility and screened advanced therapies.",
    modalities: [
      { id: "cold-plunge", title: "Cold Plunge Circuits", description: "Timed cold-water immersion with guided rest.", detail: "A commercial ice bath is planned for launch; final temperature and capacity are to be confirmed.", category: "cold", availability: planned, medicalNote: false },
      { id: "contrast-therapy", title: "Contrast Therapy Lanes", description: "Alternating hot and cold immersion with timed rest.", detail: "Cold plunge → sauna or hot pool → rest.", category: "contrast", availability: planned, medicalNote: false },
      { id: "compression", title: "Compression Boots Lounges", description: "Timed air-compression sessions using boots or sleeves.", detail: "Boots and sleeves, 20–30 minute sessions.", category: "compression", availability: planned, medicalNote: false },
      { id: "infrared", title: "Infrared Zones", description: "Infrared heat sessions for relaxation.", detail: "Outdoor-rated infrared sauna for 6–8 people; infrared mats planned.", category: "heat", availability: "at-launch", medicalNote: false },
      { id: "red-light", title: "Red Light Therapy", description: "LED light bed sessions for recovery.", detail: "", category: "light", availability: planned, medicalNote: false },
      { id: "hyperbaric", title: "Hyperbaric Oxygen Chamber", description: "Pressurized oxygen sessions; health screening is required.", detail: "HBOT chamber sessions are planned.", category: "oxygen", availability: planned, medicalNote: true },
      { id: "cryotherapy", title: "Cryotherapy Chambers", description: "Whole-body exposure to ultra-cold temperatures.", detail: "2–3 minute sessions.", category: "cold", availability: planned, medicalNote: true },
      { id: "sauna", title: "Sauna Facilities", description: "Traditional heat sessions for relaxation.", detail: "Finnish-style dry sauna and outdoor-rated infrared sauna; dedicated men's and women's facilities planned for the wellness level.", category: "heat", availability: "at-launch", medicalNote: false },
      { id: "mobility", title: "Mobility Studios", description: "Dedicated spaces for guided mobility sessions.", detail: "Foam rollers, massage guns, resistance bands.", category: "mind-body", availability: "at-launch", medicalNote: false },
      { id: "breathwork", title: "Breathwork Practices", description: "Structured, guided breathing sessions.", detail: "Box breathing, coherence training and guided protocols.", category: "mind-body", availability: "phase-2", medicalNote: false },
      { id: "sleep-lab", title: "Sleep Labs", description: "Planned consultations about sleep habits and tracking options.", detail: "", category: "sleep", availability: planned, medicalNote: false },
      { id: "nad-music", title: "NAD+ Music Therapy", description: "Planned IV NAD+ sessions with curated soundscapes; health screening is required.", detail: "Vibroacoustic therapy beds are planned.", category: "mind-body", availability: planned, medicalNote: true },
    ],
    disclaimer: "Advanced therapies such as hyperbaric oxygen, cryotherapy and NAD+ IV therapy are planned, and require health screening. Consult your doctor before use. Nothing on this site is medical advice.",
  },

  // ---------- pricing (§B.7) ----------
  pricing: {
    intro: "Transparent pricing for locals and travelers. Value-led, premium, and accessible to core local athletes.",
    notes: [
      "All prices in Philippine Peso (PHP) with USD approximations at Php 58 = US$1.",
      "Drop-in and day-pass rates may be higher on weekends, long weekends and peak travel periods.",
      "Published rates will be reviewed after the first 90 days.",
    ],
    groups: pricingGroups,
    faq: [
      { id: "online-age", question: "How old do I need to be to book online?", answer: "You must be 18 or older to send a booking request, create an account or pay online. Proposed participation ages: 16 and older for classes (13 to 15 in Foundations with a guardian), 18 and older for the sauna and ice bath." },
      { id: "validity", question: "How long are class packs valid?", answer: "5-Class Intro Pack: 60 days. 10-Class Pack: 90 days. 5-Class Yoga Pack: 90 days. 10-Class Yoga Pack: 120 days." },
      { id: "guest-passes", question: "How do guest passes work?", answer: "Premium members receive 2 guest passes per month." },
      { id: "freeze", question: "Can I freeze my membership?", answer: "Proposed, pending legal review: freeze 1 to 3 months a year with 7 days' notice, at no fee." },
      { id: "booking-window", question: "How far ahead can I book a class?", answer: "Eligible classes open 14 days ahead, including today. Checkout holds an unpaid place for 15 minutes." },
      { id: "cancel", question: "How do class cancellations work?", answer: "Cancel an eligible class from your account until 12 hours before it starts. Inside that cutoff, a refund or returned credit is not automatic." },
      { id: "waitlist", question: "What happens when a class is full?", answer: "Submit a waitlist request. The team contacts you if a place opens; you are not booked until they confirm it." },
      { id: "peak", question: "Why do some visitor rates vary?", answer: "Drop-in and day-pass rates can be higher on weekends, long weekends and peak travel periods." },
      { id: "founding", question: "What is the founding-member offer?", answer: "A founding rate of 30% off for your first six months (for example, Athlete at Php 3,150 a month instead of Php 4,500), plus priority access and an exclusive launch event. Availability is limited to the first {foundingCap} founding members." },
      { id: "recovery-access", question: "How do I access sauna and ice bath?", answer: "A single session is Php 450, a five-session bundle is Php 2,000, and Premium membership includes 4 recovery credits each month. Request a recovery appointment until live slots open." },
      { id: "recovery-bundle", question: "How much does the recovery bundle save?", answer: "Five sauna or ice-bath sessions cost Php 2,000, against Php 2,250 at the single-session rate: a saving of Php 250, about 11%." },
      { id: "early-booking", question: "Is there an early-booking discount for camps?", answer: "A 20% early-booking discount applies to camps booked at least 60 days in advance." },
      { id: "opening-day", question: "When does BaseCamp open?", answer: "The proposed opening day is Saturday 6 March 2027, awaiting the owner's sign-off. Founding memberships are open now." },
      { id: "hours", question: "What are the opening hours?", answer: "Proposed: Mon–Fri 5:00 AM–10:00 PM and Sat–Sun 6:00 AM–8:00 PM. A coach is on the floor Mon–Fri 6:00–10:00 AM and 4:00–9:00 PM, and Sat–Sun 7:00 AM–12:00 PM. Recovery runs Mon–Fri 7:00 AM–9:00 PM and Sat–Sun 8:00 AM–7:00 PM. Closed on Good Friday, Christmas Day and New Year's Day." },
      { id: "min-age", question: "What is the minimum age?", answer: "Proposed: 16 and older for the gym and classes; ages 13 to 15 only in Foundations, with a parent or guardian present; 18 and older for the sauna and ice bath." },
      { id: "what-bring", question: "What should I bring?", answer: "A water bottle, a towel, and a change of clothes if you plan to shower. The first-visit guide has the full list." },
      { id: "class-length", question: "How long is a class?", answer: "45 to 60 minutes. Foundations sessions are 45 minutes." },
      { id: "class-size", question: "How many people are in a class?", answer: "Proposed class sizes: 12 for station classes, 16 for the CrossFit-style group class, 8 for Foundations and 20 for the HYROX-style simulation." },
      { id: "classes-week", question: "How many classes run each week?", answer: "The proposed week has 23 coached sessions: CrossFit-style group classes, HYROX-style station classes, Foundations, run club, strength and conditioning, a Saturday simulation and Sunday mobility." },
      { id: "beginner", question: "I am new to training. Where do I start?", answer: "Start with Foundations, the beginner on-ramp: 45-minute sessions for up to 8 people, four times a week in the proposed timetable (Mon and Wed 7:15 AM, Fri 5:00 PM, Sat 10:00 AM)." },
      { id: "hyrox-official", question: "Is BaseCamp an official HYROX gym?", answer: "No. BaseCamp trains HYROX-style: the eight race stations and running, coached for race preparation. It holds no official HYROX status." },
      { id: "no-show", question: "What if I miss a booked class?", answer: "Proposed: two no-shows within 30 days pause online booking for 7 days." },
      { id: "cancel-membership", question: "How do I cancel a monthly membership?", answer: "Proposed, pending legal review: give 30 days' notice. Leaving during the 6 founding months ends the founding rate." },
      { id: "day-pass-move", question: "Can I move a day pass to another date?", answer: "Proposed: day passes are non-refundable, but you can move one once to another date within 30 days." },
      { id: "we-cancel", question: "What if BaseCamp cancels a class or event?", answer: "Proposed: you get a full refund." },
      { id: "recovery-settings", question: "How long is a sauna or ice-bath session?", answer: "Proposed: 45-minute booked slots. Sauna rounds of up to 15 minutes, 2 to 3 rounds; ice bath at 10–15 °C for 1 to 3 minutes a round. An attendant is on the recovery level." },
      { id: "events", question: "What events are planned?", answer: "Proposed: the Founders Workout and open house on opening day, Friday Night Lights every Friday from 12 March 2027, the Opening Race on 27 March 2027, a monthly time trial and monthly Night Games. Members enter free; non-members pay the day-pass price." },
      { id: "camps", question: "When are the first camps?", answer: "Proposed: a weekend camp on 15–16 May 2027 and a five-day immersive on 7–11 June 2027, 16 places each. Camps take enquiries only; there is no online deposit." },
      { id: "stay", question: "Where do camp guests stay?", answer: "Villa Del Rey, our partner stay, with the partner shuttle to BaseCamp. Shuttle times are confirmed with your camp booking." },
      // 4 Dec 2026: 11 more answers (29 → 40), from facts already on the site.
      { id: "lockers-showers", question: "Are there lockers and showers?", answer: "Yes. Women's and men's locker rooms and showers open at launch, on the first floor next to the lounge and café." },
      { id: "getting-here", question: "How do I get to BaseCamp?", answer: "BaseCamp is in the Capitol Complex in Pili, Camarines Sur. Naga Airport is about 3 km away (10–15 minutes by car or tricycle); Bicol International Airport near Legazpi is about 70–77 km (1.5–3 hours by car, van or bus). The getting-here page has the details." },
      { id: "first-visit", question: "What happens on my first visit?", answer: "Book or request your session, arrive 15 minutes early, check in at the desk, train, then use the lounge or recovery. The first-visit page walks through the five steps and what to bring." },
      { id: "need-fit", question: "Do I need to be fit before I start?", answer: "No. Every class can be scaled, and Foundations is built for people who are new to structured training. Tell the team about any injury or condition before your first session." },
      { id: "races", question: "Can I race at BaseCamp?", answer: "Proposed: the Opening Race on Saturday 27 March 2027, a monthly time trial on the first Sunday of each month and Night Games on the last Saturday. Members enter free; non-members pay the Php 800 weekend day pass. Each race has its own page with a sign-up form." },
      { id: "password", question: "I forgot my password. What do I do?", answer: "On the log-in page, choose \"Forgot password?\" and enter your account email. We email you a link to set a new password; it works for 1 hour and only once." },
      { id: "pay-methods", question: "How do I pay?", answer: "Online checkout through PayMongo or PayPal opens when live payments start. Until then, the team replies to your request with payment details." },
      { id: "languages", question: "Is the website in my language?", answer: "Yes. The site is in English, Filipino, Bikol, Cebuano, Korean, Japanese, Chinese, Spanish, Portuguese and Russian: use the globe button at the top of the page. The privacy and terms pages stay in English and Filipino." },
      { id: "recovery-first-time", question: "I've never used a sauna or ice bath. Is it for me?", answer: "Start short: a few minutes in the sauna and under a minute in the ice bath, with an attendant on the recovery level. The sauna and ice bath are for ages 18 and older. If you are pregnant or have a heart, blood-pressure or other medical condition, check with your doctor first." },
      { id: "week-cost", question: "What does a training week in Pili cost?", answer: "For one person, about Php 8,750–19,150 for a budget week and Php 36,950–44,450 for a comfortable one: room, meals, getting around and training, from public prices checked on 4 December 2026. Flights are extra. The getting-here page shows the breakdown and sources." },
      { id: "camp-plan", question: "What does a camp day look like?", answer: "Proposed: technique and running in the morning, a strength or race session in the afternoon, then sauna and ice bath. Each camp page shows the day-by-day plan, from the one-day workshop to the five-day immersive." },
    ],
  },

  // ---------- schedule (§B.10) ----------
  schedule: {
    intro: "The facility operates throughout the day and week, with morning classes, open gym periods, private sessions, and evening programming, creating continuous activation.",
    notice: "",
    rhythm: dayRhythm.map(({ id, title, body }) => ({ id, title, description: body })),
    timetable,
    recurring: [
      { id: "leaderboards", title: "Daily Leaderboards", cadence: "Daily", night: false, availability: planned, description: "Overall, age-group, weight-class, and change-over-time rankings." },
      { id: "time-trials", title: "Weekly Time Trials", cadence: "Weekly", night: false, availability: planned, description: "HYROX-style stations tested every week." },
      { id: "night-games", title: "Night Games (HYROX-style)", cadence: "Monthly", night: true, availability: planned, description: "Competitive events under lights, team competitions with spectators and leaderboards." },
      { id: "friday-night-lights", title: "Friday Night Lights (CrossFit-style)", cadence: "Weekly", night: true, availability: planned, description: "Our signature weekly event with scaled divisions and a social gathering afterward." },
      { id: "night-runs", title: "Night Runs", cadence: "Weekly", night: true, availability: planned, description: "Headlamp trail runs under the stars and illuminated lake loops." },
      { id: "partner-challenges", title: "Partner Challenges", cadence: "Regular", night: false, availability: planned, description: "Two-person team workouts with a random or chosen partner." },
      { id: "obstacle-races", title: "Obstacle Races", cadence: "Monthly", night: false, availability: planned, description: "Around the lake and through forests, over different distances, with family-friendly options." },
      { id: "team-challenges", title: "3-Hour Team Challenges", cadence: "Quarterly", night: false, availability: planned, description: "Endurance relays of running, rowing, lifting, and skills, fundraising for local community projects." },
    ],
    events: [
      // Dates below are PROPOSED (2 Dec 2026, for the owner's sign-off; src/data/proposed.ts has the opening day).
      { id: "founders-workout", title: "Founders Workout + open house", kind: "launch", date: "", dateLabel: "Proposed: Sat 6 Mar 2027, 7:00 AM", availability: planned, description: "Opening day. The first coached workout for founding members, then an open house with zone tours for everyone until noon. Free.", ctaHref: "/membership/founding" },
      { id: "community-dinner", title: "Community Dinner", kind: "launch", date: "", dateLabel: "Proposed: Sat 6 Mar 2027, 6:00 PM", availability: planned, description: "Opening night with the BaseCamp community. Free for founding members; places for guests by request.", ctaHref: "/contact?interest=events" },
      { id: "friday-night-lights", title: "Friday Night Lights (CrossFit-style)", kind: "community", date: "", dateLabel: "Proposed: every Friday from 12 Mar 2027, 7:00–8:00 PM", availability: planned, description: "A scaled team workout under lights, then a social hour. Up to 16 athletes. Members free; non-members use a ₱650 day pass.", ctaHref: "/schedule/timetable" },
      { id: "opening-race", title: "BaseCamp Opening Race (HYROX-style simulation)", kind: "competition", date: "", dateLabel: "Proposed: Sat 27 Mar 2027, 7:00 AM", availability: planned, description: "8 × 1 km runs and 8 stations, raced in heats of 20. Includes timing, a leaderboard and a sauna and ice-bath session after. Members free; non-members ₱800, the weekend day pass.", ctaHref: "/contact?interest=events" },
      { id: "monthly-time-trial", title: "Monthly time trial", kind: "competition", date: "", dateLabel: "Proposed: first Sunday monthly from 4 Apr 2027, 7:00 AM", availability: planned, description: "A timed HYROX-style benchmark you repeat each month to track progress. Up to 20 athletes. Members free; non-members ₱800.", ctaHref: "/contact?interest=events" },
      { id: "night-games", title: "Night Games (HYROX-style)", kind: "competition", date: "", dateLabel: "Proposed: last Saturday monthly from 24 Apr 2027, 6:00 PM", availability: planned, description: "Team relays under lights with spectators and a leaderboard. Teams of 2 to 4. Members free; non-members ₱800.", ctaHref: "/contact?interest=events" },
      { id: "skill-clinics", title: "Skill Clinics", kind: "workshop", date: "", dateLabel: "Regular: dates to be announced", availability: "phase-2", description: "Technique workshops and HYROX-style clinics.", ctaHref: "/contact?interest=day-clinic" },
      { id: "nutrition-seminars", title: "Nutrition Seminars", kind: "workshop", date: "", dateLabel: "Regular: dates to be announced", availability: planned, description: "Performance nutrition, Filipino-food style.", ctaHref: "/contact?interest=events" },
      { id: "community-comps", title: "Community Comps", kind: "competition", date: "", dateLabel: "Regular: dates to be announced", availability: planned, description: "Regular competitions building local engagement.", ctaHref: "/contact?interest=events" },
      { id: "trail-festival", title: "CamSur Trail Festival", kind: "festival", date: "", dateLabel: "Date to be announced", availability: planned, description: "Mass-participation trail running.", ctaHref: "/contact?interest=events" },
      { id: "lake-endurance", title: "Lake Endurance Challenge", kind: "festival", date: "", dateLabel: "Date to be announced", availability: planned, description: "Endurance racing around the lake.", ctaHref: "/contact?interest=events" },
      { id: "mtb-classic", title: "Mountain Bike Classic", kind: "festival", date: "", dateLabel: "Date to be announced", availability: planned, description: "Mountain bike racing on purpose-built trails.", ctaHref: "/contact?interest=events" },
    ],
    leaderboardCategories: ["Overall", "Age-group", "Weight-class", "Change over time"],
  },

  // ---------- story (§B.11) ----------
  story: {
    positioning: {
      notLine: "Not a gym. Not a spa. Not a camp. Not a resort.",
      headline: "BaseCamp CamSur = Southeast Asia's Performance Playground.",
      sub: "Where athletes, beginners, and travelers come to train, recover, and connect: shaped by nature, structured training, and community.",
      breakdown: [
        { id: "playground", title: "Performance Playground", body: "Playground suggests fun, exploration and possibility; performance means focused training and clear goals." },
        { id: "everyone", title: "Athletes, beginners and travelers", body: "Elite athletes train alongside fitness newcomers. Everyone is welcome." },
        { id: "pillars", title: "Train. Transform. Thrive.", body: "Training and recovery are equal priorities, and social connection is part of the experience." },
        { id: "sources", title: "Nature, structure and community", body: "Nature provides the setting and some training tools. Planned measurements give guests a starting point. Community creates belonging and motivation." },
      ],
    },
    brandPillars: [
      { id: "adventure", title: "Adventure", body: "Every session should feel like exploring something new." },
      { id: "recovery", title: "Recovery", body: "Hard training only pays off when you recover properly." },
      { id: "community", title: "Community", body: "Shared effort builds bonds that last." },
      { id: "nature", title: "Nature", body: "The landscape shapes every workout." },
      { id: "performance", title: "Performance", body: "Clear goals and consistent training matter." },
    ],
    founders: {
      eyebrow: "Founders' vision", title: "Why this place. Why this approach.",
      paragraphs: [
        "BaseCamp CamSur represents the future of integrated fitness and wellness in CamSur. Combining CrossFit-style training, HYROX-style preparation, outdoor training, commercial gym facilities, and comprehensive recovery services, we're creating a destination for athletes and wellness enthusiasts worldwide.",
        "Why here? While others do beaches, CamSur offers the freshwater and forest alternative. Cooler temperatures, calmer waters, mountain backdrops: a different kind of paradise.",
        "Why this approach? Training and recovery are planned together, so every space, every program and every design choice serves the athlete's complete journey.",
        "BaseCamp is for athletes seeking structured training, for travelers seeking adventure, and for a community seeking connection through shared challenge in nature.",
      ],
      signature: "The BaseCamp CamSur founding team",
      image: `${F}/facility-landscape.jpg`,
    },
    buildUpdates: [
      { id: "execution-underway", date: "", title: "The execution is underway", body: "The vision is clear and construction is underway. Follow every phase of the build: zone reveals, equipment arrivals and design details coming to life.", image: `${F}/facility-aerial.jpg`, tag: "Build" },
      { id: "design", date: "", title: "Designed to grow from the landscape", body: "Raw concrete, natural timber and local stone. Shade-first, open-air, and never a mall gym.", image: `${F}/facility-render-a1-2.jpg`, tag: "Design" },
    ],
  },

  // ---------- people (§B.12) ----------
  people: { coaches: [], partners: [], testimonials: [] },

  // ---------- gallery (§B.12b) ----------
  // Only images the label rule recognises (src/components/ui/ai-image.ts): AI images under /generated/ and concept
  // renders under /images/facilities/. BaseCamp is not built yet, so an unlabelled photo of a finished gym would
  // read as the real place. Swap in dated construction photos (under /images/facilities/photos/) as they exist.
  gallery: {
    eyebrow: "Community", title: "Follow the movement.",
    intro: "Training intensity, nature, community, behind-the-scenes build updates, and coach spotlights.",
    posts: [
      {
        id: "build-destination", platform: "Facebook", type: "Facility", pillar: "build", format: "Update", badge: "Built from the ground up",
        title: "The destination", caption: "A new home for movement is taking shape in Camarines Sur.",
        detail: "Follow the spaces, details, and progress behind a new destination for performance, recovery, and community in Pili.",
        image: `${F}/facility-detail.jpg`, imagePosition: "center", href: "https://www.facebook.com/basecampcamsur",
      },
      {
        id: "training-purpose", platform: "Instagram", type: "Strength", pillar: "training", format: "Photo", badge: "Training intensity",
        title: "Built with purpose", caption: "Foundational strength work for training, sport, and everyday movement.",
        detail: "Purposeful sessions use foundational movements, clear coaching cues, and considered repetitions.",
        image: `${G}/strength-conditioning.webp`, imagePosition: "center 42%", href: "https://www.instagram.com/basecampcamsur/",
      },
      {
        id: "recovery-reset", platform: "Instagram", type: "Recovery", pillar: "recovery", format: "Photo", badge: "Recovery rituals",
        title: "Reset and restore", caption: "Make space for the work ahead.",
        detail: "Recovery sits inside the training rhythm. Follow the planned practices, spaces, and guided sessions between harder days.",
        image: `${G}/recovery-mobility.webp`, imagePosition: "center 42%", href: "https://www.instagram.com/basecampcamsur/",
      },
      {
        id: "coach-progress", platform: "Facebook", type: "Coaching", pillar: "coaches", format: "Photo", badge: "Coach spotlight",
        title: "Progress, guided", caption: "Focused coaching with room to grow.",
        detail: "Meet the coaching approach behind Basecamp: clear direction, thoughtful progressions, and support shaped around the person doing the work.",
        image: `${G}/personal-coaching.webp`, imagePosition: "center 38%", href: "https://www.facebook.com/basecampcamsur",
      },
      {
        id: "community-motion", platform: "X", type: "Training", pillar: "community", format: "Update", badge: "Community moments",
        title: "One movement at a time", caption: "Purpose-built sessions, shared by the community.",
        detail: "See the energy, coaching cues, and everyday work behind Basecamp training—from foundational movement to high-output sessions.",
        image: `${G}/functional-training.webp`, imagePosition: "center 48%", href: "https://x.com/basecampcamsur",
      },
    ],
  },

  // ---------- whyCamsur (§B.13) ----------
  whyCamsur: {
    title: "Why CamSur.",
    intro: "CamSur is a feature, not a compromise: natural beauty, accessibility, and local culture.",
    reasons: [
      { id: "adventure", title: "Established adventure destination", body: "CamSur is known for wakeboarding, water sports, and outdoor activities." },
      { id: "climate", title: "Tropical climate", body: "The climate supports outdoor training across much of the year, subject to weather and safety conditions." },
      { id: "alternative", title: "An undiscovered alternative", body: "A fresh alternative to Bali and Phuket: freshwater and forest instead of beach, with cooler temperatures, calmer waters and mountain backdrops." },
      { id: "access", title: "Tourism infrastructure", body: "Domestic travel routes connect CamSur with Manila, alongside an existing hospitality ecosystem." },
    ],
    story: "BaseCamp brings the region together as a performance lifestyle hub, with Philippine warmth and accessibility.",
  },
};

