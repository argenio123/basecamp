export type WorkoutType = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  theme: "race" | "industrial" | "documentary" | "restore" | "team";
  focus: string;
  format: string;
  /** Effort range on one plain scale, Easy → Moderate → High → Max (shown on /classes with duration and level). */
  intensity: string;
  /** Who the class suits, as "Label: detail" (same pattern as programme levels). */
  level: string;
  /** Planned class length: the launch plan is 45 to 60 minutes per class (CLASS_FAQ in programs-static.ts); the final
   *  duration is shown on each class before booking opens. */
  duration: string;
  session: readonly string[];
  outcomes: readonly string[];
};

export type WorkoutGroup = {
  id: string;
  title: string;
  description: string;
  slugs: readonly string[];
};

export const WORKOUT_TYPES: readonly WorkoutType[] = [
  {
    slug: "skierg-conditioning",
    title: "SkiErg",
    shortTitle: "SkiErg",
    description: "A planned station class focused on SkiErg setup, cadence and interval work.",
    image: "/images/programs/stations/skierg-machine.jpg",
    imageAlt: "Athlete pulling the SkiErg handles in a concrete training space",
    theme: "race",
    focus: "Lats + core + cardio",
    format: "1,000 m efforts and intervals",
    intensity: "Moderate → High",
    level: "All levels: pace scaled",
    duration: "45–60 min (planned)",
    session: ["Technique", "Cadence", "Intervals", "Reset"],
    outcomes: ["Hinge-and-pull setup", "Cadence practice", "Full-body intervals"],
  },
  {
    slug: "sled-push",
    title: "Sled Push",
    shortTitle: "Sled Push",
    description: "A planned station class focused on sled setup, loaded steps and 50 m pushes.",
    image: "/images/programs/stations/sled-push-man.jpg",
    imageAlt: "Athlete driving a plate-loaded sled forward",
    theme: "industrial",
    focus: "Leg power + drive",
    format: "50 m push intervals",
    intensity: "High",
    level: "All levels: load scaled",
    duration: "45–60 min (planned)",
    session: ["Position", "Drive", "Heavy pushes", "Recover"],
    outcomes: ["Body-angle setup", "Loaded step practice", "50 m intervals"],
  },
  {
    slug: "sled-pull",
    title: "Sled Pull",
    shortTitle: "Sled Pull",
    description: "A planned station class focused on brace position, rope rhythm and 50 m pulls.",
    image: "/images/programs/stations/sled-pull.jpg",
    imageAlt: "Athlete pulling a loaded sled with a strap across a concrete floor",
    theme: "industrial",
    focus: "Grip + posterior chain",
    format: "50 m rope-pull intervals",
    intensity: "High",
    level: "All levels: load scaled",
    duration: "45–60 min (planned)",
    session: ["Brace", "Hand rhythm", "Heavy pulls", "Recover"],
    outcomes: ["Brace-position setup", "Hand-over-hand rhythm", "Loaded pulls"],
  },
  {
    slug: "burpee-broad-jumps",
    title: "Burpee Broad Jumps",
    shortTitle: "Burpee Jumps",
    description: "A planned station class focused on landing setup, burpee-jump rhythm and distance intervals.",
    image: "/images/programs/stations/burpee-broad-jump.jpg",
    imageAlt: "Athlete mid broad jump across a concrete training floor",
    theme: "race",
    focus: "Full-body power",
    format: "80 m movement intervals",
    intensity: "High",
    level: "All levels: movement scaled",
    duration: "45–60 min (planned)",
    session: ["Landing prep", "Burpee rhythm", "Distance sets", "Reset"],
    outcomes: ["Landing setup", "Burpee-jump rhythm", "Distance intervals"],
  },
  {
    slug: "rowing",
    title: "Rowing",
    shortTitle: "Rowing",
    description: "A planned station class focused on stroke sequence, display-guided pacing and 1,000 m rows.",
    image: "/images/programs/stations/row.jpg",
    imageAlt: "Athlete on a seated cable row in a concrete training space",
    theme: "race",
    focus: "Cardio + posterior chain",
    format: "1,000 m rows and intervals",
    intensity: "Moderate → High",
    level: "All levels: pace scaled",
    duration: "45–60 min (planned)",
    session: ["Stroke setup", "Rate control", "Working rows", "Easy finish"],
    outcomes: ["Stroke sequence", "Split practice", "1,000 m intervals"],
  },
  {
    slug: "farmers-carry",
    title: "Farmer’s Carry",
    shortTitle: "Carry",
    description: "A planned station class focused on pick-up setup, posture practice and loaded carries.",
    image: "/images/programs/stations/farmers-carry.jpg",
    imageAlt: "Athlete carrying two kettlebells across a concrete floor",
    theme: "industrial",
    focus: "Grip + core",
    format: "200 m loaded carries",
    intensity: "Moderate → High",
    level: "All levels: load scaled",
    duration: "45–60 min (planned)",
    session: ["Brace", "Pick up", "Carry sets", "Unload"],
    outcomes: ["Pick-up setup", "Posture under load", "200 m carries"],
  },
  {
    slug: "sandbag-lunges",
    title: "Sandbag Lunges",
    shortTitle: "Lunges",
    description: "A planned station class focused on bag position, step control and loaded-lunge intervals.",
    image: "/images/programs/stations/sandbag-lunge.jpg",
    imageAlt: "Athlete lunging with a sandbag across the shoulders on a lined floor",
    theme: "industrial",
    focus: "Legs + stability",
    format: "100 m loaded lunges",
    intensity: "Moderate → High",
    level: "All levels: load scaled",
    duration: "45–60 min (planned)",
    session: ["Position", "Step control", "Distance sets", "Release"],
    outcomes: ["Bag-position setup", "Step-control practice", "100 m intervals"],
  },
  {
    slug: "wall-balls",
    title: "Wall Balls",
    shortTitle: "Wall Balls",
    description: "A planned station class focused on target setup, squat-throw rhythm and rep sets.",
    image: "/images/programs/stations/wall-ball-squat.jpg",
    imageAlt: "Athlete squatting with a wall ball beside a concrete wall",
    theme: "race",
    focus: "Legs + overhead power",
    format: "Technique and rep sets",
    intensity: "High",
    level: "All levels: load and reps scaled",
    duration: "45–60 min (planned)",
    session: ["Target setup", "Squat rhythm", "Rep sets", "Recover"],
    outcomes: ["Target setup", "Squat-throw rhythm", "Rep sets"],
  },
] as const;

export const WORKOUT_GROUPS: readonly WorkoutGroup[] = [
  {
    id: "stations",
    title: "Eight stations. One engine.",
    description: "Each station follows a 1 km run in the HYROX-style format. Class formats, coaches and times are TBC.",
    slugs: ["skierg-conditioning", "sled-push", "sled-pull", "burpee-broad-jumps", "rowing", "farmers-carry", "sandbag-lunges", "wall-balls"],
  },
] as const;

export function workoutTypeBySlug(slug: string) {
  return WORKOUT_TYPES.find((item) => item.slug === slug);
}
