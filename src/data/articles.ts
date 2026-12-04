// Guide articles (4 Dec 2026): training plans, race guides, recovery how-tos, eating for training with Filipino food,
// and training trips to CamSur. With the three city race guides they make 20 guides on /visit/guides.
// General guidance only: no medical promises, no event affiliation, and no fact the rest of the site doesn't hold.
// Each article is one page at /visit/guides/<slug> (src/app/visit/guides/[slug]/page.tsx).

export type ArticleCategory = "training" | "race" | "recovery" | "food" | "trip";
export type ArticleSection = { title: string; body: string; points?: string[] };
export type Article = {
  slug: string;
  category: ArticleCategory;
  title: string;
  summary: string;
  minutes: number;
  image: string;
  imageAlt: string;
  sections: ArticleSection[];
};

export const ARTICLES_UI = {
  eyebrow: "Guides and articles",
  title: "Train, race, recover, eat.",
  intro: "Short, practical guides for hybrid athletes, with Filipino food and a training trip to CamSur.",
  categories: { training: "Training plan", race: "Race guide", recovery: "Recovery", food: "Food", trip: "Training trip" } as Record<ArticleCategory, string>,
  readTime: "{n} min read",
  read: "Read the guide",
  more: "More guides",
  allGuides: "All guides",
  disclaimer: "General guidance, not medical advice. If you have an injury, are pregnant or have a medical condition, check with a doctor before you change your training.",
};

const G = "/images/programs/generated";
const S = "/images/programs/stations";

export const ARTICLES: Article[] = [
  // ---------- training plans ----------
  {
    slug: "first-hybrid-race-12-weeks", category: "training", minutes: 5,
    title: "Your first hybrid race: a 12-week plan",
    summary: "Three phases that take you from regular training to a confident first race.",
    image: `${G}/functional-training.webp`, imageAlt: "Athlete pushing a weighted sled",
    sections: [
      { title: "Weeks 1–4: build the base", body: "Train four days a week: two runs, one strength session and one station session. Keep every run easy enough to talk.", points: ["Learn each station with light loads", "Add 5–10 minutes to your longest run each week", "Sleep and eat well before you add intensity"] },
      { title: "Weeks 5–8: join the pieces", body: "Start linking a run to a station, the way the race does. One weekly session becomes your race simulation.", points: ["Run 1 km, then do one station, three to four times", "Practise moving straight from the station back into running", "Keep one easy run every week"] },
      { title: "Weeks 9–12: sharpen and taper", body: "Do one longer simulation at race pace in week 10. Then cut your training by a third in the last two weeks so you arrive fresh.", points: ["Repeat your race-day breakfast in training", "Check your shoes and kit are already worn in", "Rest the day before the race"] },
    ],
  },
  {
    slug: "running-for-hybrid-racing", category: "training", minutes: 4,
    title: "Running for hybrid racing",
    summary: "Most of a hybrid race is running. Here is how to build the engine between the stations.",
    image: `${G}/endurance.webp`, imageAlt: "Athlete running during an endurance session",
    sections: [
      { title: "Mostly easy, some hard", body: "Keep about four in five runs easy. Easy running builds the base you lean on when your legs are tired from the stations." },
      { title: "One quality session a week", body: "Choose intervals (for example 6 × 1 km at race pace with 90 seconds' rest) or a steady tempo run. Not both in the same week while you build up." },
      { title: "Run on tired legs", body: "Once a week, run straight after lunges or wall balls. It teaches you to settle into your pace when the race gets hard.", points: ["Start slower than feels right", "Shorten your stride and keep a quick cadence", "Look ahead, relax your shoulders"] },
    ],
  },
  {
    slug: "strength-for-the-stations", category: "training", minutes: 4,
    title: "Strength for the stations",
    summary: "The sleds, carries and lunges reward strength you can repeat. These are the lifts that carry over.",
    image: `${S}/sled-push-man.jpg`, imageAlt: "Athlete pushing a sled",
    sections: [
      { title: "Legs and hips", body: "Squats, split squats and deadlifts build the drive for sled pushes and lunges. Two sessions a week are enough.", points: ["3–4 sets of 6–10 controlled reps", "Leave one or two reps in reserve"] },
      { title: "Grip and trunk", body: "Farmers carries and planks keep you upright when you are tired. Carry heavy for short distances, then walk the race distance lighter." },
      { title: "Practise the movement, not just the weight", body: "Sled technique matters as much as strength: a low body angle, short steady steps and arms locked. Film one set to check your position." },
    ],
  },
  {
    slug: "training-in-heat-and-humidity", category: "training", minutes: 4,
    title: "Training in heat and humidity",
    summary: "Warm, humid days slow everyone down. Plan for it instead of fighting it.",
    image: `${G}/endurance.webp`, imageAlt: "Athlete training outdoors on a warm day",
    sections: [
      { title: "Give your body time", body: "It takes one to two weeks of regular training in the heat to adapt. Start with shorter sessions and build up." },
      { title: "Train early or late", body: "Morning and evening sessions are cooler. Keep the hardest efforts for those times and go by effort, not pace, at midday." },
      { title: "Know when to stop", body: "Stop and cool down if you feel dizzy, confused, stop sweating or feel sick. Rest in the shade, drink and tell a coach or staff member.", points: ["Wear light, breathable clothing", "Drink before you feel thirsty", "Pace by breathing and effort"] },
    ],
  },
  // ---------- race guides ----------
  {
    slug: "the-eight-stations-explained", category: "race", minutes: 5,
    title: "The eight stations, explained",
    summary: "What each HYROX-style station asks of you, and one tip for each.",
    image: `${S}/sled-pull.jpg`, imageAlt: "Athlete pulling a sled with a rope",
    sections: [
      { title: "Engine stations", body: "SkiErg and rowing test your engine. Settle into a pace you could hold for the whole race, then build in the last 200 m.", points: ["SkiErg: hinge at the hips, not just the arms", "Rowing: legs first, then back, then arms"] },
      { title: "Strength stations", body: "Sled push, sled pull, burpee broad jumps and sandbag lunges test your legs under fatigue.", points: ["Sled push: low and steady, no stopping", "Sled pull: walk the rope back hand over hand", "Lunges: step long enough to keep your knee off the floor at a steady rhythm"] },
      { title: "Finishers", body: "Farmers carry and wall balls come late in the race. Break the wall balls into planned sets before you start, and keep the carry moving." },
    ],
  },
  {
    slug: "how-to-pace-a-hybrid-race", category: "race", minutes: 4,
    title: "How to pace a hybrid race",
    summary: "The race is won in the second half. Start slower than you think and save something for the end.",
    image: `${G}/strength-conditioning.webp`, imageAlt: "Athlete pacing during a race simulation",
    sections: [
      { title: "Set your run pace", body: "Your race-run pace is slower than your 1 km pace on fresh legs. Use your simulations to find a pace you can repeat eight times." },
      { title: "Use the stations to recover your breathing", body: "Move steadily through the stations and avoid short sprints followed by long stops. Long stops cost more time than a slower, steady pace." },
      { title: "Plan the last third", body: "Know where you will push: usually after the last sled. Until then, hold back a little.", points: ["Write your target splits on your arm or watch", "Don't chase people in the first kilometre"] },
    ],
  },
  {
    slug: "race-week-checklist", category: "race", minutes: 4,
    title: "Race week: a day-by-day checklist",
    summary: "What to do, eat and pack in the last seven days before a race.",
    image: `${G}/functional-training.webp`, imageAlt: "Athlete preparing race gear",
    sections: [
      { title: "Monday to Wednesday", body: "Keep training short and sharp: a few race-pace efforts, no new exercises and no very hard sessions.", points: ["Confirm the date, venue and start wave on the organiser's page", "Book transport to packet collection"] },
      { title: "Thursday and Friday", body: "Rest or move lightly. Eat your normal meals with a little more rice or other carbohydrate, and drink regularly.", points: ["Pack shoes, two outfits, gloves if allowed, snacks and ID", "Charge your watch and phone"] },
      { title: "Race day", body: "Eat the breakfast you practised, arrive early and warm up for 10–15 minutes. Start calm and follow your plan." },
    ],
  },
  {
    slug: "racing-as-a-pair-or-relay", category: "race", minutes: 3,
    title: "Racing as a pair or relay team",
    summary: "Doubles and relays are a great first race. Here is how to share the work and stay in sync.",
    image: `${G}/strength-conditioning.webp`, imageAlt: "Two athletes training together",
    sections: [
      { title: "Split by strengths", body: "Plan who leads each station before race day. Short swaps keep you both fresher than long turns." },
      { title: "Run together", body: "In doubles you run together, so the pace is the slower partner's comfortable pace. Agree on it in training." },
      { title: "Talk simply", body: "Use short calls like \"switch\", \"ten more\" and \"go\". Practise one full simulation together before the race." },
    ],
  },
  // ---------- recovery ----------
  {
    slug: "sauna-and-ice-bath-first-timers", category: "recovery", minutes: 4,
    title: "Sauna and ice bath: a first-timer's guide",
    summary: "How to try heat and cold safely, and how they fit around training.",
    image: "/images/facilities/2F Plunge.webp", imageAlt: "Render of the BaseCamp plunge pools",
    sections: [
      { title: "Start short", body: "Try a few minutes in the sauna and under a minute in the ice bath. Add time only if you feel well. At BaseCamp, an attendant is on the recovery level.", points: ["Shower before you start", "Drink water before and after", "Leave if you feel dizzy or unwell"] },
      { title: "Time it with training", body: "Many athletes keep the ice bath away from strength sessions they want to adapt to, and use the sauna to relax at the end of the day. Notice what helps you sleep and feel ready the next day." },
      { title: "Check with a doctor first if…", body: "you are pregnant, or have a heart, blood-pressure or circulation condition, or any condition affected by heat or cold. The sauna and ice bath at BaseCamp are for ages 18 and older." },
    ],
  },
  {
    slug: "sleep-and-rest-days", category: "recovery", minutes: 3,
    title: "Sleep and rest days",
    summary: "Training is the stimulus; you improve while you rest. Make rest part of the plan.",
    image: `${G}/endurance.webp`, imageAlt: "Athlete recovering after training",
    sections: [
      { title: "Protect your sleep", body: "Aim for seven to nine hours. Keep a regular bedtime, a cool dark room, and screens away for the last half hour." },
      { title: "Plan rest days", body: "Take at least one full rest day a week, and an easier week every four to six weeks." },
      { title: "Listen to warning signs", body: "Poor sleep, a heavy feeling in your legs that lasts for days, or losing interest in training are signs to ease off for a few days." },
    ],
  },
  {
    slug: "fifteen-minute-mobility-routine", category: "recovery", minutes: 3,
    title: "A 15-minute mobility routine",
    summary: "Five moves for hips, ankles and upper back, the areas hybrid racing works hardest.",
    image: `${G}/strength-conditioning.webp`, imageAlt: "Athlete stretching on a mat",
    sections: [
      { title: "The routine", body: "Do each move for about two to three minutes, slowly and without pain.", points: ["Deep squat hold, holding on to something if needed", "Kneeling hip-flexor stretch, each side", "Ankle rocks against a wall", "Thoracic rotations on all fours", "Hamstring floss lying on your back"] },
      { title: "When to do it", body: "After an easy run, before bed or on a rest day. Five minutes most days does more than an hour once a week." },
    ],
  },
  {
    slug: "the-week-after-a-race", category: "recovery", minutes: 3,
    title: "The week after a race",
    summary: "How to recover well and come back stronger.",
    image: `${G}/functional-training.webp`, imageAlt: "Athletes relaxing after a race",
    sections: [
      { title: "Days 1–3", body: "Walk, stretch gently and sleep. Eat well, with protein at every meal. Skip hard training." },
      { title: "Days 4–7", body: "Return to easy running and light strength work. Keep the intensity low until your legs feel normal." },
      { title: "Review your race", body: "Write down your splits, what went well and one thing to work on. That note shapes your next training block." },
    ],
  },
  // ---------- food ----------
  {
    slug: "fuel-training-with-filipino-food", category: "food", minutes: 4,
    title: "Fuelling training with Filipino food",
    summary: "You don't need special food. Here is how familiar Filipino meals cover what hybrid training needs.",
    image: "/images/facilities/1st floor- cafeteria-v2.webp", imageAlt: "Render of the BaseCamp café",
    sections: [
      { title: "Build the plate", body: "Half vegetables, a quarter rice or other carbohydrate, a quarter protein. Add more rice on big training days.", points: ["Protein: chicken, fish, eggs, tofu, pork adobo in sensible portions", "Vegetables: pinakbet, ginisang gulay, laing", "Carbohydrate: rice, kamote, saba banana"] },
      { title: "Bicol favourites", body: "Laing and Bicol express are rich with coconut milk and chilli. Enjoy them, but keep the heavy, spicy dishes away from the hours before a hard session." },
      { title: "Snacks that work", body: "Saba banana, boiled kamote, pandesal with egg, or a handful of pili nuts give steady energy between sessions." },
    ],
  },
  {
    slug: "race-day-breakfast-filipino-way", category: "food", minutes: 3,
    title: "Race-day breakfast, the Filipino way",
    summary: "Simple, familiar breakfasts that sit well before a race.",
    image: "/images/facilities/1st floor- cafeteria-v2.webp", imageAlt: "Render of the BaseCamp café",
    sections: [
      { title: "Eat two to three hours before", body: "Choose something easy to digest with carbohydrate and a little protein.", points: ["Rice with egg and a little tinapa", "Pandesal with peanut butter and a banana", "Champorado (not too heavy) or oatmeal"] },
      { title: "Avoid the surprises", body: "Skip very oily, very spicy or new foods on race morning. Test your breakfast before a long training session first." },
      { title: "Top up before the start", body: "A banana or a small snack 30–60 minutes before the start, and sips of water." },
    ],
  },
  {
    slug: "hydration-in-the-tropics", category: "food", minutes: 3,
    title: "Hydration in the tropics",
    summary: "How much to drink, and when water alone is not enough.",
    image: `${G}/endurance.webp`, imageAlt: "Athlete drinking water during training",
    sections: [
      { title: "Drink through the day", body: "Pale yellow urine is a good everyday guide. Keep a water bottle with you instead of drinking a lot at once." },
      { title: "Replace salt on long, sweaty days", body: "After long sessions in the heat, add electrolytes or a salty snack. Buko juice (coconut water) helps, but it is not enough on its own for heavy sweating." },
      { title: "Don't overdo it", body: "Drinking far more than you sweat can also be dangerous. Drink to thirst during races, plus planned sips at the water stations." },
    ],
  },
  // ---------- training trips ----------
  {
    slug: "plan-a-training-week-in-pili", category: "trip", minutes: 4,
    title: "Plan a training week in Pili",
    summary: "Flights, a place to stay, getting around and what a week costs.",
    image: "/images/visit/generated/camps-and-trips-arrival.webp", imageAlt: "Training camp guests arriving with travel bags",
    sections: [
      { title: "Getting there", body: "Fly into Naga Airport, which is in Pili itself (about 3 km from BaseCamp), or into Bicol International Airport near Legazpi (about 70–77 km, 1.5–3 hours by road). Check flight schedules before you book." },
      { title: "Where to stay and what it costs", body: "Budget rooms in Pili start at about US$13–33 a night. A full budget week for one person, with meals, getting around and training, is about Php 8,750–19,150. The getting-here page shows the breakdown." },
      { title: "Shape your week", body: "Train hard on three or four days, keep one outdoor day, and use the sauna and ice bath on the easier days. A camp package plans the week for you." },
    ],
  },
  {
    slug: "outdoor-training-around-camsur", category: "trip", minutes: 3,
    title: "Outdoor training around CamSur",
    summary: "Trails, water and the mountain: ways to train outside around Pili.",
    image: "/images/visit/generated/why-camsur-lake-training.webp", imageAlt: "Athletes training by the water in Camarines Sur",
    sections: [
      { title: "Mount Isarog", body: "The national park above Naga has trails through forest. The main trail starts at Panicuason in Naga City, and a summit climb is a full-day hike of eight to ten hours. Get the park permit first and go with a guide." },
      { title: "On the water", body: "The CamSur Watersports Complex, in the same Capitol Complex as BaseCamp, has cable wakeboarding: a fun active rest afternoon (paid separately)." },
      { title: "Stay safe outside", body: "Start early to avoid the heat, carry water, tell someone your route and check the weather. Heavy rain makes trails slippery." },
    ],
  },
];
