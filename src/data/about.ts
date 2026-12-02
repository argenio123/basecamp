// Static About + Contact copy (spec §C.7/§C.8; stage-3 §1), taken from the deck. Editable copy (positioning,
// brand pillars, founders, build journal, partners, and the home keys completeSystem / differentiators /
// founders / build now rendered on About) comes from getSiteContent() instead.
// Pages: /about (overview), /about/design, /about/the-build, /contact.

type Item = { title: string; body: string };

export const ABOUT_HERO = {
  eyebrow: "About",
  title: "A purpose-built destination where performance meets lifestyle.",
  image: "/images/facilities/facility-exterior.jpg",
  imageAlt: "BaseCamp CamSur facility exterior set against the CamSur landscape",
};

/** "At a glance" summaries (≤25 words each, stage-3 §6). */
export const ABOUT_GLANCE = {
  overview: "BaseCamp CamSur is a purpose-built destination in Camarines Sur where performance training, recovery, and lifestyle come together in one place.",
  design: "Built into the landscape.\nLakes and jungle outside.\nNature as a training partner.",
  build: "Build in progress.\nUpdates to follow.\nOpening date TBC.",
  contact: "Join the early access list, send an inquiry about camps, corporate, or partnerships, or find directions to BaseCamp CamSur.",
};

export const DESIGN_HERO = {
  eyebrow: "",
  title: "Built for performance.",
  intro: "Architecture shaped by training and the landscape.",
  image: "/images/programs/classes-hero.jpg",
  imageAlt: "Athletes training in a brick-and-concrete gym",
};

export const BUILD_HERO = {
  eyebrow: "",
  title: "Built from the ground up.",
  intro: "Built from the ground up in Camarines Sur. Follow the construction and the plans ahead.",
  image: "/images/programs/stations/sled-push-man.jpg",
  imageAlt: "Athlete driving a loaded sled across the gym floor",
};

export const VISION = {
  eyebrow: "The vision",
  title: "One connected destination.",
  columns: [
    { label: "Not a gym", body: "Beyond repetitive indoor workouts and crowded urban facilities", highlight: false },
    { label: "Not a resort", body: "More than passive relaxation and standard hospitality", highlight: false },
    { label: "A connected model", body: "Active Wellness + Sports Tourism", highlight: true },
  ],
  lead: "BaseCamp CamSur brings structured training, planned recovery spaces, and lifestyle programming into one destination.",
  body: "The plan goes beyond adding amenities to a gym or classes to a resort: each space is designed around training, time between sessions, and community.",
};

export const PROBLEM = {
  eyebrow: "Why BaseCamp",
  title: "The problem we're solving.",
  lead: "Today's athletes often look for more than workouts: structured training, community, and an environment designed for longer stays.",
  body: "Many athletes train across disciplines, plan recovery alongside performance, and value community. BaseCamp CamSur is designed to bring those elements together in one place.",
  /** Overview summary of `body` (stage-3 §1: [problem] + [edge] merged as short copy; intros ≤2 sentences). */
  short: "Athletes train across disciplines, plan recovery alongside performance, and seek real community. BaseCamp CamSur is designed to bring those elements together.",
  gaps: [
    { title: "Urban gyms fall short", body: "Crowded, indoor environments offering repetitive programming without the space, natural elements, or infrastructure serious athletes need." },
    { title: "Wellness resorts miss the mark", body: "Passive experiences focused on relaxation rather than performance, lacking the training intensity and programming hybrid athletes demand." },
    { title: "Sports tourism is fragmented", body: "Disconnected experiences requiring athletes to patch together training facilities, recovery options, and accommodation across multiple locations." },
  ] satisfies Item[],
};

export const PILLARS = {
  eyebrow: "Brand promise",
  phases: [
    { label: "Train", phase: "Effort", body: "The effort phase: structured performance work that challenges and builds" },
    { label: "Transform", phase: "Recovery", body: "The recovery phase: planned rest, mobility, and time between harder sessions" },
    { label: "Thrive", phase: "Lifestyle", body: "The lifestyle phase: sustainable practices, authentic community, and lasting change" },
  ],
  promise: "This brand promise guides the architecture, programmes, and operating plan. Each design choice supports the complete guest journey.",
  pillarsTitle: "Five pillars guide every decision.",
};

export const IDENTITY = {
  eyebrow: "Who we are",
  title: "Sports first. Recovery as essential. A destination worth the trip.",
  items: [
    { title: "Sports & performance", body: "CrossFit-style, HYROX-style, and outdoor training at the core" },
    { title: "Wellness & recovery", body: "Recovery built in as essential infrastructure" },
    { title: "Destination", body: "Train somewhere worth traveling to" },
  ] satisfies Item[],
};

export const EDGE = {
  eyebrow: "Our edge",
  title: "Our edge: structured training meets natural beauty.",
  contrastLabel: "Three destinations, three promises",
  intro: "BaseCamp CamSur is designed to bring performance training, outdoor activity and recovery together in one place.",
  chips: ["Functional fitness", "HYROX-style preparation", "Outdoor performance conditioning", "Planned recovery spaces", "Lake-based multi-sport training", "Planned progress tracking"],
  contrast: [
    { place: "Bali", promise: "Feel good", body: "Leave feeling relaxed, spiritually connected and emotionally refreshed.", highlight: false },
    { place: "Phuket", promise: "Train hard", body: "Leave exhausted from intensive training.", highlight: false },
    { place: "CamSur", promise: "Track progress", body: "Planned: take baseline measurements and repeat the same measures before departure.", highlight: true },
  ],
  closing: "The plan is simple: train, recover and track the same measures over time.",
};

/** /about/design floor plan: the ground-floor top view with numbered zones (pin x / y in % of the image). */
export const FLOOR_PLAN = {
  eyebrow: "The layout",
  title: "One floor, every zone.",
  intro: "The ground floor from above.",
  image: "/images/facilities/top view.webp",
  imageAlt: "Top-down render of the BaseCamp CamSur ground floor with its training, locker, and studio zones",
  width: 5504,
  height: 3072,
  zones: [
    { label: "Functional training area", description: "Open turf and rigs for functional workouts.", x: 20, y: 34 },
    { label: "Locker rooms & showers", description: "Changing spaces, showers, and daily essentials.", x: 41, y: 52 },
    { label: "Strength & cardio floor", description: "Free weights and cardio equipment in one zone.", x: 62, y: 40 },
    { label: "Café bar", description: "Coffee, shakes, and quick post-session refuels.", x: 63, y: 78 },
    { label: "Lounge & reception", description: "A relaxed welcome and community meeting point.", x: 80, y: 55 },
    { label: "Yoga studio", description: "A calm space for yoga, mobility, and breathwork.", x: 77.5, y: 76 },
    { label: "Stairs to the recovery floor", description: "Direct access to dedicated recovery spaces.", x: 81, y: 22 },
  ],
};

export const BUILD = {
  eyebrow: "Build journal",
  title: "Built from the ground up.",
  line: "Every construction photo becomes content. Every design decision becomes a story.",
  followLabel: "Follow the build",
};

export const DIFFERENT = {
  eyebrow: "Why we're different",
  title: "What makes us different.",
  items: [
    { title: "Integrated destination", body: "Performance training and recovery in one CamSur destination" },
    { title: "Planned recovery infrastructure", body: "The plan includes dedicated second-floor wellness spaces and multiple recovery modalities, phased over time." },
    { title: "Purpose-built, not adapted", body: "Every space designed specifically for its function, not a converted warehouse or repurposed building." },
  ] satisfies Item[],
};

export const VISION_AHEAD = {
  eyebrow: "Looking ahead",
  title: "The vision ahead.",
  aspirations: [
    { title: "A training destination", body: "The place athletes choose for camps, competitions, and focused training blocks" },
    { title: "A wellness authority", body: "Trusted voice in performance, recovery, and athletic longevity" },
    { title: "A sports tourism icon", body: "The definitive model for integrated performance destinations in Asia" },
  ] satisfies Item[],
  movement: "The ambition is for BaseCamp CamSur to become more than a facility. The plan includes Phase 2 camp inquiries, group visits with facilitator details TBC, team off-sites, and Phase 2 longer stays.",
  closing: "The vision isn't about building a gym. It's about creating the destination where Southeast Asia's fitness community gathers, trains, and grows together.",
  beyondTitle: "Beyond the flagship",
  beyond: [
    { title: "Flagship events", body: "Annual competitions and training camps that become calendar fixtures, drawing international participants." },
    { title: "Regional competitions", body: "Hosting qualifying events for major competitions." },
  ] satisfies Item[],
};

export const PARTNERS = {
  eyebrow: "Planned partnerships",
  title: "Partnerships to be confirmed.",
  typeLabel: { accommodation: "Accommodation", transport: "Transport", wellness: "Wellness", ambassador: "Ambassadors" },
  typeOrder: ["accommodation", "transport", "wellness", "ambassador"],
} as const;

/** /contact (spec §C.8 + stage-3 §1: At a glance · enquiry form · address + map link). */
export const CONTACT = {
  eyebrow: "Early access",
  title: "Become an early member.",
  lead: "Join the early access list: early-member rates, exclusive updates, and priority access.",
  formEyebrow: "Get in touch",
  formTitle: "Two ways to reach us.",
  formIntro: "Early access puts you on the early access list. Inquiry is for corporate off-sites, camps, group bookings, partnerships, and media.",
  foundingLink: "About early membership",
  findEyebrow: "Find us",
  findTitle: "Address & directions.",
  findIntro: "BaseCamp CamSur is in Camarines Sur, Philippines. Getting there, transfers, and the map are on the Visit page.",
  visitLink: "Getting there",
};

export const ABOUT_CTA = {
  title: "Come build with us.",
  body: "Join the early access list for early-member rates, exclusive updates and priority access.",
};
