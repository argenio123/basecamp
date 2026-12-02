// Static facilities copy (spec §C.4, deck pp.20–40). Editable recovery data lives in content `recovery`;
// stats come from `home.stats`. Zone 6 (storage & staff) is never public (spec §0.9).
// Stage 3 (§1): /facilities = design + arrival; /facilities/training = training zones, running loop,
// all-weather; /facilities/recovery = recovery; /facilities/lifestyle = social lounge, fuel, signature
// spaces. (The /facilities/gallery page was removed; it redirects to /facilities.)
import type { Availability } from "@/content/types";
import { FACILITY_ANCHORS, FACILITY_ANCHOR_LABEL, type FacilityAnchor } from "@/content/constants";

export type FacilityDetails = {
  audience: string;
  access: string;
  booking: string;
  programs: string[];
  technical?: string;
};
export type FacilityItem = { title: string; body?: string; availability?: Availability; details?: FacilityDetails };
export type FacilityZone = FacilityItem & { image: string; imageAlt: string };
export type FacilityHero = { eyebrow: string; title: string; intro: string; image: string; imageAlt: string };

export const FACILITIES_HERO: FacilityHero = {
  eyebrow: "",
  title: "The plan, made visible.",
  intro: "See the approved design direction for BaseCamp CamSur, with every render and planned space labelled for what it is today.",
  image: "/images/facilities/facility-aerial.jpg",
  imageAlt: "Aerial architectural rendering of BaseCamp CamSur",
};

export const DESIGN = {
  eyebrow: "Design",
  title: "Built into the ground. Not just the brand.",
  pillars: [
    { title: "Modern Tropical", body: "Architecture that responds to climate, while maintaining contemporary aesthetic and professional presence" },
    { title: "Glass-Forward Design", body: "Breathable spaces with natural light and sightlines that create energy and openness" },
    { title: "Material Contrast", body: "Steel structure with warm wood accents balancing industrial performance with natural comfort" },
    { title: "Integrated Landscape", body: "Palm trees and native planting woven into the architecture rather than added around it" },
  ] satisfies FacilityItem[],
  chips: ["Tropical brutalist: raw concrete, natural timber, local stone", "Shade-first", "Open-air", "No “mall gym” feel"],
  quote: "Looks premium. Feels athletic. Films beautifully.",
};

/** Zone journey 01–05, in order (hrefs resolve to the zone's stage-3 page via currentHrefFor). */
export const ZONES: { anchor: FacilityAnchor; label: string }[] = [
  FACILITY_ANCHORS.arrival, FACILITY_ANCHORS.training, FACILITY_ANCHORS.running, FACILITY_ANCHORS.recovery, FACILITY_ANCHORS.social,
].map((anchor) => ({ anchor, label: FACILITY_ANCHOR_LABEL[anchor] }));

export const ARRIVAL = {
  title: "Arrival & welcome.",
  intro: "Parking, reception, and initial views.",
  items: [
    {
      title: "Central lobby",
      body: "Check in, orient your visit, and get support before training or recovery.",
      availability: "at-launch",
      details: { audience: "Members, day guests, and camp groups", access: "Included with every visit", booking: "No booking required", programs: ["All BaseCamp experiences"], technical: "Professional reception and information desk at the main arrival point." },
    },
    {
      title: "Seamless zones",
      body: "Move easily between training, recovery, and social spaces throughout the day.",
      availability: "at-launch",
      details: { audience: "All visitors", access: "Included with every visit", booking: "No booking required", programs: ["Training", "Recovery", "Camps"], technical: "Intuitive circulation connects the primary public zones." },
    },
  ] satisfies FacilityItem[],
};

export const TRAINING = {
  title: "Training zones.",
  zones: [
    {
      title: "Dedicated CrossFit-style area",
      body: "Planned strength, skill and conditioning spaces; final class formats and coaches are TBC.",
      availability: "at-launch",
      details: { audience: "Group-training athletes and camps", access: "Eligible class or gym membership", booking: "Book coached sessions", programs: ["Functional Training", "Strength & Conditioning"], technical: "Approved planned fit-out: rigs, platforms and functional-training equipment." },
      image: "/images/facilities/1st floor- crossfit area-v2.webp",
      imageAlt: "Architectural render of the dedicated CrossFit-style training area",
    },
    {
      title: "Complete fitness gym",
      body: "Follow an independent strength plan or add focused accessory work around coached sessions.",
      availability: "at-launch",
      details: { audience: "Independent athletes and coaching clients", access: "Eligible gym membership or pass", booking: "Open access during member hours", programs: ["Strength & Conditioning", "Personal Coaching"], technical: "Strength equipment, cardio machines, and dedicated accessory-work zones." },
      image: "/images/facilities/1st floor- gym area-v2.webp",
      imageAlt: "Architectural render of the fitness gym and strength equipment",
    },
    {
      title: "Expansive outdoor space",
      body: "Train speed, carries and conditioning at full scale in the CamSur environment.",
      availability: "at-launch",
      details: { audience: "Endurance athletes, teams, and large groups", access: "Eligible membership, pass, or camp", booking: "Classes and group blocks require booking", programs: ["Endurance", "Functional Training"], technical: "673 m² for sprint work, sled pushes, carries and large-group programming." },
      image: "/images/programs/program-endurance.webp",
      imageAlt: "Outdoor conditioning session under tropical skies",
    },
  ] satisfies FacilityZone[],
  planned: [
    {
      title: "HYROX-style Experience Lanes",
      body: "Practice complete race stations and transitions in a permanent performance setup.",
      availability: "planned",
      details: { audience: "Hybrid racers and competition camps", access: "Access details to be confirmed", booking: "Program sessions will require booking", programs: ["Endurance", "Strength & Conditioning"], technical: "All eight stations, a minimum 25 m sled track and feature walls at the sled and rowing stations." },
    },
    {
      title: "Open-air training decks",
      body: "Train outdoors with elevated lake and mountain views.",
      availability: "planned",
      details: { audience: "Small groups and independent athletes", access: "Access details to be confirmed", booking: "Booking policy to be confirmed", programs: ["Functional Training", "Recovery & Mobility"], technical: "Elevated open-air platforms integrated with the landscape." },
    },
  ] satisfies FacilityItem[],
  statsQuote: "Training spaces are deliberately open and visible… effort is celebrated, and community is built through shared work.",
  equipmentTitle: "Planned equipment fit-out",
  equipment: [
    { title: "Strength", items: ["Competition-grade rigs and pull-up structures", "4 commercial power racks", "12 Olympic barbells", "Bumper plate sets", "Dumbbells 5–50kg", "Kettlebells 8–48kg", "6 adjustable benches"] },
    { title: "Cardio", items: ["8 Concept2 RowErgs", "6 Assault AirBikes or BikeErgs", "4 SkiErgs", "4 treadmills"] },
    { title: "Functional", items: ["4 competition sleds", "4 sets of 15m battle ropes", "12 plyo boxes (20/24/30\")", "20 wall balls (6–14kg)", "Medicine balls (3–15kg)"] },
    { title: "HYROX-style", items: ["8 sandbags (10/20/30kg)", "4 pairs of farmers-carry handles", "A custom 25m sled push track"] },
  ],
};

export const RUNNING = {
  title: "Running loop.",
  intro: "Continuous path integrated with nature, varying terrain.",
  items: [
    { title: "Signature outdoor trails", body: "Run or hike measured routes at a distance and difficulty that suit your session.", availability: "planned", details: { audience: "Runners, hikers and camp groups", access: "Access details to be confirmed", booking: "Guided clinics require booking", programs: ["Endurance", "Camps"], technical: "Marked circuits with multiple distances, maps, signage and varied terrain." } },
    { title: "Lakeside training loops", body: "Build pace and aerobic capacity around Lago Del Rey.", availability: "planned", details: { audience: "Endurance athletes and run clubs", access: "Access details to be confirmed", booking: "Club sessions require booking", programs: ["Endurance", "Run Club"], technical: "Measured loops with distance markers and elevation profiles." } },
    { title: "Open water swim courses", body: "Train distance and confidence in a managed open-water setting.", availability: "planned", details: { audience: "Competent swimmers and endurance athletes", access: "Special-session access", booking: "Supervised sessions require booking", programs: ["Endurance", "Training Camps"], technical: "Designated swim courses supported by safety boats." } },
    { title: "Wellness trails", body: "Use gentle sunrise and sunset movement to recover between harder sessions.", availability: "planned", details: { audience: "All levels and recovery guests", access: "Access details to be confirmed", booking: "Guided hikes require booking", programs: ["Recovery & Mobility", "Camps"], technical: "Low-intensity nature routes planned for sunrise and sunset use." } },
  ] satisfies FacilityItem[],
};

export const RECOVERY = {
  eyebrow: "Recovery",
  title: "Recovery-forward, not workout-forward.",
  sub: "Adaptation happens during recovery, not during training. Recovery is integrated as core programming, not an optional extra.",
  core: {
    title: "Core infrastructure",
    items: [
      { title: "Cold plunge pools", body: "Timed cold-water immersion with guided rest between rounds.", availability: "planned", details: { audience: "Athletes and camp groups", access: "Recovery pass or eligible plan", booking: "Reserve a recovery slot", programs: ["Recovery & Mobility"], technical: "Dedicated cold-immersion infrastructure for structured sessions." } },
      { title: "Hot plunge pools", body: "Timed warm-water immersion for a planned contrast circuit.", availability: "planned", details: { audience: "Recovery guests and training camps", access: "Recovery pass or eligible plan", booking: "Reserve a recovery slot", programs: ["Recovery & Mobility"], technical: "Hot-water infrastructure designed to pair with cold immersion." } },
      { title: "Dedicated saunas", body: "Add controlled heat exposure to a deliberate recovery routine.", availability: "at-launch", details: { audience: "Members and recovery guests", access: "Recovery pass or eligible plan", booking: "Reserve a recovery slot", programs: ["Recovery & Mobility"], technical: "Dedicated heat facilities, with separate men's and women's areas planned." } },
      { title: "Mobility & breathwork", body: "Guided mobility, stretching and breathing practice in a quieter space.", availability: "at-launch", details: { audience: "All levels", access: "Eligible class or recovery access", booking: "Guided sessions require booking", programs: ["Recovery & Mobility"], technical: "Dedicated floor space and equipment for mobility, stretching and breathwork." } },
    ] satisfies FacilityItem[],
  },
  volume: {
    title: "Built for volume",
    items: [
      { title: "Entire second floor", body: "Recover without competing with the noise and movement of the training floor.", availability: "at-launch", details: { audience: "Members, visitors and camp groups", access: "Recovery pass or eligible plan", booking: "Individual modalities may require booking", programs: ["Recovery & Mobility", "Training Camps"], technical: "A dedicated wellness level with circulation planned for simultaneous use." } },
      { title: "Multiple treatment rooms", body: "Book focused massage, bodywork, and recovery treatments.", availability: "planned", details: { audience: "Athletes needing individual treatment", access: "Treatment add-on", booking: "Booking required", programs: ["Personal Coaching", "Recovery & Mobility"], technical: "Separate rooms for private hands-on treatment services." } },
      { title: "Hyperbaric chamber", body: "Access a specialist recovery modality following appropriate screening.", availability: "planned", details: { audience: "Screened recovery clients", access: "Specialist session add-on", booking: "Screening and booking required", programs: ["Recovery & Mobility"], technical: "Hyperbaric oxygen equipment remains part of the future facility plan." } },
      { title: "Gradual cooling rooms", body: "Transition safely between heat, cold, and rest during contrast protocols.", availability: "planned", details: { audience: "Contrast-therapy users", access: "Recovery pass or eligible plan", booking: "Reserve a recovery slot", programs: ["Recovery & Mobility"], technical: "Temperature-transition spaces supporting guided contrast routines." } },
    ] satisfies FacilityItem[],
  },
  quote: "This is planned as working recovery infrastructure for members, visitors and camp groups, not a decorative spa.",
  gridTitle: "Recovery modalities",
  rituals: { title: "Recovery rituals", body: "Contrast therapy path: cold plunge → hot tub → rest. Guided breathwork sessions and structured recovery protocols. Make recovery systematic, not ad hoc." },
  launchEquipment: {
    title: "Launch recovery equipment",
    items: ["Commercial ice bath (4–6 people)", "Outdoor-rated infrared sauna (6–8 people)", "Massage guns, foam rollers, resistance bands, stretching mats, and yoga props"],
  },
  pricingLink: { label: "See recovery pricing", href: "/membership/price-guide#recovery-pricing" },
};

/** /facilities/recovery: a starter contrast circuit. General guidance only: the temperatures are typical industry ranges,
 *  not BaseCamp equipment settings (staff confirm those on the day). The page's own safety box stays as it is. */
export const CONTRAST_CIRCUIT = {
  eyebrow: "First-timers",
  title: "A starter contrast circuit.",
  intro: "General guidance for a first sauna and ice bath session, not a BaseCamp protocol. Temperatures are typical industry ranges, not BaseCamp settings: staff will confirm the settings on the day.",
  steps: [
    { title: "Sauna · 10–15 min", body: "Start at the shorter end. Traditional saunas typically run at about 70–100°C, infrared saunas at about 45–65°C." },
    { title: "Rest · 2–5 min", body: "Step out, cool down at room temperature, sip water and let your breathing settle." },
    { title: "Ice bath · 1–3 min", body: "Ice baths typically run at about 10–15°C. Lower in slowly, keep your head above water and breathe out long and slow." },
    { title: "Rest · 5–10 min", body: "Dry off, warm up naturally and drink water before the next round." },
    { title: "Repeat · 2–3 rounds", body: "Two or three rounds is plenty for a first session. Stop early if you feel dizzy, numb or unwell." },
  ] satisfies FacilityItem[],
};

export const SOCIAL = {
  title: "Social & lounge.",
  items: [
    { title: "Café & social hub", body: "Refuel, meet training partners, and stay connected beyond the workout.", availability: "planned", details: { audience: "Members, visitors and companions", access: "Public areas; purchases separate", booking: "No booking for general use", programs: ["Events", "Training Camps"], technical: "Food, beverage and social seating planned around performance nutrition." } },
    { title: "Yoga & movement studio", body: "Practice mobility and mind-body work away from the main training floor.", availability: "phase-2", details: { audience: "All levels", access: "Eligible class or recovery plan", booking: "Classes require booking", programs: ["Recovery & Mobility"], technical: "Dedicated studio space for yoga, mobility and complementary movement." } },
    { title: "Events & workshops", body: "Learn new skills and connect through clinics, seminars, and gatherings.", availability: "planned", details: { audience: "Members, teams and the local community", access: "Varies by event", booking: "Event registration required", programs: ["Events", "Workshops"], technical: "Flexible gathering areas support education and community programming." } },
    { title: "Outdoor integration", body: "Move, rest, and socialise across shaded landscaped areas.", availability: "at-launch", details: { audience: "All visitors", access: "Included with site access", booking: "No booking required", programs: ["All BaseCamp experiences"], technical: "Landscape links indoor, semi-covered and outdoor public spaces." } },
    { title: "Extended stays", body: "Phase 2 concept for camp guests and longer visits; exact access and inclusions remain TBC.", availability: "phase-2", details: { audience: "Camp guests and long-stay visitors", access: "Phase 2 · access to be confirmed", booking: "Inquiry only until dates and stays are confirmed", programs: ["Training Camps", "Visitor Experiences"], technical: "Long-dwell spaces are part of the Phase 2 plan." } },
  ] satisfies FacilityItem[],
};

export const FUEL = {
  eyebrow: "Fuel",
  title: "Filipino food for a full training day.",
  line: "A planned café menu built around familiar dishes, practical portions and clear ingredients.",
  label: "Planned café menu concepts",
  columns: [
    { title: "Filipino staples", items: ["Adobo with a choice of protein", "Sinigang with seasonal vegetables"] },
    { title: "Local ingredients", items: ["Ube-based snacks", "Malunggay greens", "Calamansi drinks"] },
    { title: "Bicolano dishes", items: ["Laing with minimal oil", "Coconut-based dishes", "Chilli peppers"] },
  ],
  chips: ["Hydration choices", "Fermented foods (burong mustasa)", "Protein-forward snacks", "Ingredient and allergen information"],
};

export const SIGNATURE = {
  eyebrow: "Signature spaces",
  title: "Spaces designed with a point of view.",
  items: [
    { title: "HYROX-style feature walls" },
    { title: "Finish gates", body: "LED time and name displays" },
    { title: "Ice bath pits", body: "Sculptural concrete, lake backdrop" },
    { title: "Scenic open gym decks", body: "360° views" },
    { title: "Rope climbs over water" },
    { title: "Floating training platforms" },
    { title: "Hill sprint frame" },
    { title: "Sauna glass walls", body: "Sunset sauna" },
  ].map((i) => ({ ...i, availability: "planned" as const })) satisfies FacilityItem[],
  av: {
    title: "Audio-visual",
    body: "Planned large-format displays, programmable LEDs and zoned audio.",
    quote: "The design target is a clear event atmosphere without overstating what is installed today.",
  },
};

export const ALL_WEATHER = {
  eyebrow: "All-weather",
  title: "Planned for tropical conditions.",
  items: [
    { title: "Outdoor and semi-covered zones", body: "Options for sun and ordinary rain; severe-weather closures still apply" },
    { title: "Shade-first design", body: "Planned deep overhangs and planting" },
    { title: "Night training capability", body: "Planned task lighting for training zones and ambient lighting for paths" },
    { title: "Drinking stations", body: "Locations to be confirmed before opening" },
    { title: "First aid", body: "Locations and operating plan to be confirmed before opening" },
  ] satisfies FacilityItem[],
};

export const GALLERY = {
  eyebrow: "Gallery",
  title: "Built to be filmed",
  body: "Step inside the first-floor training, welcome, work, and changing spaces planned for BaseCamp CamSur.",
  images: [
    { src: "/images/facilities/1st floor- lobby-v2.webp", alt: "Architectural render of the BaseCamp lobby and reception", wide: true },
    { src: "/images/facilities/1st floor- gym area-v2.webp", alt: "Architectural render of the BaseCamp fitness gym" },
    { src: "/images/facilities/1st floor- crossfit area-v2.webp", alt: "Architectural render of the BaseCamp CrossFit-style training area" },
    { src: "/images/facilities/1st floor- cafeteria-v2.webp", alt: "Architectural render of the BaseCamp cafeteria and communal seating" },
    { src: "/images/facilities/1st floor- yoga-v2.webp", alt: "Architectural render of the BaseCamp yoga and movement studio" },
    { src: "/images/facilities/1st floor- office area-v2.webp", alt: "Architectural render of the BaseCamp office area" },
    { src: "/images/facilities/1st floor- cctv room.jpg", alt: "Architectural render of the BaseCamp CCTV operations room" },
    { src: "/images/facilities/1st floor- men's locker room-v2.webp", alt: "Architectural render of the men's locker room" },
    { src: "/images/facilities/1st floor- men's shower room-v2.webp", alt: "Architectural render of the men's shower room" },
    { src: "/images/facilities/1st floor- men's rest room-v2.webp", alt: "Architectural render of the men's restroom" },
    { src: "/images/facilities/1st floor- women's locker room-v2.webp", alt: "Architectural render of the women's locker room" },
    { src: "/images/facilities/1st floor- women's rest room-v2.webp", alt: "Architectural render of the women's restroom" },
    { src: "/images/facilities/1st floor- toilet room-v2.webp", alt: "Architectural render of an accessible first-floor restroom" },
  ],
  quote: "Every room supports the complete training day.",
};

/* ---------- Stage-3 sub-page heroes (copy shortened from the sections each page holds) ---------- */
export const TRAINING_HERO: FacilityHero = {
  eyebrow: "",
  title: "Training zones.",
  intro: "Functional, strength, and outdoor zones, a running loop through nature, and spaces designed for every kind of weather.",
  image: "/images/facilities/1st floor- crossfit area-v2.webp",
  imageAlt: "Architectural render of the BaseCamp CrossFit-style training area",
};

export const RECOVERY_HERO: FacilityHero = {
  eyebrow: "",
  title: RECOVERY.title,
  intro: RECOVERY.sub,
  image: "/images/facilities/2F Plunge.webp",
  imageAlt: "Architectural render of the BaseCamp recovery level and plunge pools",
};

export const LIFESTYLE_HERO: FacilityHero = {
  eyebrow: "",
  title: "Social spaces, phased in.",
  intro: "Lobby and changing spaces are planned for launch; the café and work area are planned, and extended-stay programming is Phase 2.",
  image: "/images/facilities/1st floor- cafeteria-v2.webp",
  imageAlt: "Architectural render of the BaseCamp cafeteria and social space",
};

/** How many signature spaces show before "See all" (stage-3 §6: long lists show the first 3–6). */
export const SIGNATURE_PREVIEW = 6;

export const FACILITIES_CTA = { eyebrow: "Come and see", title: "Experience the space.", body: "Join early access to receive preview and tour announcements when they become available.", label: "Register for previews" };

/* ---------- Interior rooms: the only spaces shown on /facilities (1st floor = the v2 renders, 2nd floor = recovery level) ---------- */
/** `availability` marks a room that is not part of the launch build (shown as "Planned" / "Phase 2" on its render).
 *  `specs`: optional short measured facts or approved design-target counts. Planned numbers must say "Planned" in the
 *  line; do not present a design target as installed equipment. Leave an unknown number out rather than estimate. */
export type Room = { title: string; body: string; image: string; imageAlt: string; availability?: Availability; specs?: string[] };
const f1 = (name: string) => `/images/facilities/1st floor- ${name}-v2.webp`;
const f2 = (name: string) => `/images/facilities/2F ${name}.webp`;

export const ROOMS = {
  crossfit: { title: "CrossFit-style area", body: "Rigs, platforms, open floor.", specs: ["Planned: 4 sleds", "25 m sled track", "20 wall balls"], image: f1("crossfit area"), imageAlt: "Render of the BaseCamp CrossFit-style training area" },
  gym: { title: "Fitness gym", body: "Strength and cardio, open access.", specs: ["Planned: 4 racks", "12 barbells", "22 cardio machines"], image: f1("gym area"), imageAlt: "Render of the BaseCamp fitness gym" },
  yoga: { title: "Yoga studio", body: "Stretch, breathe, reset.", image: f1("yoga"), imageAlt: "Render of the BaseCamp yoga and movement studio", availability: "phase-2" },
  lobby: { title: "Lobby", body: "Check in and meet up.", image: f1("lobby"), imageAlt: "Render of the BaseCamp lobby and reception", availability: "at-launch" },
  cafe: { title: "Café", body: "A planned food-and-drink space; operator and opening date TBC.", image: f1("cafeteria"), imageAlt: "Render of the BaseCamp cafeteria", availability: "planned" },
  work: { title: "Work area", body: "A planned work area; access details TBC.", image: f1("office area"), imageAlt: "Render of the BaseCamp work area", availability: "planned" },
  lockersW: { title: "Women's lockers", body: "Store, change, go.", image: f1("women's locker room"), imageAlt: "Render of the women's locker room", availability: "at-launch" },
  lockersM: { title: "Men's lockers", body: "Store, change, go.", image: f1("men's locker room"), imageAlt: "Render of the men's locker room", availability: "at-launch" },
  showers: { title: "Showers", body: "Rinse off and reset.", image: f1("men's shower room"), imageAlt: "Render of the shower room", availability: "at-launch" },
  plunge: { title: "Plunge pools", body: "Hot and cold, side by side.", specs: ["Planned fit-out", "Launch ice bath: 4–6 people"], image: f2("Plunge"), imageAlt: "Render of the hot and cold plunge pools", availability: "planned" },
  hyperbaric: { title: "Hyperbaric chamber", body: "Oxygen therapy, screened first.", image: f2("New Hyperbaric"), imageAlt: "Render of the hyperbaric chamber room", availability: "planned" },
  therapy: { title: "Therapy rooms", body: "Massage and bodywork.", image: f2("Therapy"), imageAlt: "Render of a treatment room", availability: "planned" },
  recoveryLounge: { title: "Recovery lounge", body: "Rest between sessions.", specs: ["Dedicated second-floor level"], image: f2("New Lobby"), imageAlt: "Render of the recovery-level lounge" },
  recoveryShowers: { title: "Recovery showers", body: "Right on the recovery level.", image: f2("Shower"), imageAlt: "Render of the recovery-level showers" },
} satisfies Record<string, Room>;

/** Gallery order: first floor, then the recovery level. */
export const INTERIOR_GALLERY: Room[] = [
  ROOMS.lobby, ROOMS.crossfit, ROOMS.gym, ROOMS.yoga, ROOMS.cafe, ROOMS.work, ROOMS.lockersW, ROOMS.lockersM, ROOMS.showers,
  ROOMS.recoveryLounge, ROOMS.plunge, ROOMS.hyperbaric, ROOMS.therapy, ROOMS.recoveryShowers,
];
