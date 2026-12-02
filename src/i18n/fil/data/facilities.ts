// Filipino draft of src/data/facilities.ts. Same export names and types; images, hrefs, availability values and the
// zone order are identical to the English file. SIGNATURE_PREVIEW is a number: use the English module.
// Programme names inside `details.programs` (Functional Training, Strength & Conditioning, …) stay English because
// they are the programme titles used across the site.
import type * as EN from "@/data/facilities";
import type { FacilityHero, FacilityItem, FacilityZone, Room } from "@/data/facilities";
import { FACILITY_ANCHORS, type FacilityAnchor } from "@/content/constants";
import type { Localized } from "../localized";

export const FACILITIES_HERO: FacilityHero = {
  eyebrow: "",
  title: "Nakikitang plano.",
  intro: "Tingnan ang aprubadong direksiyon ng disenyo ng BaseCamp CamSur, na malinaw na nilalagyan ng label ang bawat render at planong espasyo ayon sa kasalukuyang status nito.",
  image: "/images/facilities/facility-aerial.jpg",
  imageAlt: "Aerial na architectural rendering ng BaseCamp CamSur",
};

export const DESIGN: Localized<typeof EN.DESIGN> = {
  eyebrow: "Disenyo",
  title: "Nakabaon sa lupa. Hindi lang sa brand.",
  pillars: [
    { title: "Modern Tropical", body: "Arkitekturang tumutugon sa klima, habang nananatiling kontemporaryo at propesyonal ang dating" },
    { title: "Glass-Forward na Disenyo", body: "Maaliwalas na espasyo na may natural na liwanag at tanawing nagbibigay ng enerhiya at pagkabukas" },
    { title: "Kontrast ng Materyales", body: "Bakal na istruktura na may mainit na accent ng kahoy, binabalanse ang industrial na performance at natural na ginhawa" },
    { title: "Integrated na Tanawin", body: "Mga puno ng palma at katutubong halaman na hinabi sa mismong arkitektura, hindi lang idinagdag sa paligid" },
  ] satisfies FacilityItem[],
  chips: ["Tropical brutalist: hilaw na konkreto, natural na kahoy, lokal na bato", "Inuuna ang lilim", "Open-air", "Walang “gym sa mall” na dating"],
  quote: "Mukhang premium. Ramdam na athletic. Maganda sa camera.",
};

const ANCHOR_LABEL_FIL: Record<FacilityAnchor, string> = {
  arrival: "Pagdating at pagsalubong", "training-zones": "Mga training zone", "running-loop": "Running loop", recovery: "Recovery", "social-lounge": "Social at lounge",
};

/** Zone journey 01–05, in the same order as the English list. */
export const ZONES: { anchor: FacilityAnchor; label: string }[] = [
  FACILITY_ANCHORS.arrival, FACILITY_ANCHORS.training, FACILITY_ANCHORS.running, FACILITY_ANCHORS.recovery, FACILITY_ANCHORS.social,
].map((anchor) => ({ anchor, label: ANCHOR_LABEL_FIL[anchor] }));

export const ARRIVAL: Localized<typeof EN.ARRIVAL> = {
  title: "Pagdating at pagsalubong.",
  intro: "Paradahan, reception, at ang unang tanaw.",
  items: [
    {
      title: "Central lobby",
      body: "Mag-check in, alamin ang takbo ng pagbisita mo, at humingi ng tulong bago mag-train o mag-recover.",
      availability: "at-launch",
      details: { audience: "Mga member, day guest, at camp group", access: "Kasama sa bawat pagbisita", booking: "Hindi kailangang mag-book", programs: ["Lahat ng BaseCamp experience"], technical: "Propesyonal na reception at information desk sa pangunahing pasukan." },
    },
    {
      title: "Tuloy-tuloy na mga zone",
      body: "Madaling lumipat-lipat sa training, recovery, at social spaces buong araw.",
      availability: "at-launch",
      details: { audience: "Lahat ng bisita", access: "Kasama sa bawat pagbisita", booking: "Hindi kailangang mag-book", programs: ["Training", "Recovery", "Camps"], technical: "Madaling daanan na nagdudugtong sa mga pangunahing public zone." },
    },
  ] satisfies FacilityItem[],
};

export const TRAINING: Localized<typeof EN.TRAINING> = {
  title: "Mga training zone.",
  zones: [
    {
      title: "Nakalaang CrossFit-style area",
      body: "Mga nakaplanong strength, skill at conditioning space; TBC pa ang final class format at coach.",
      availability: "at-launch",
      details: { audience: "Mga group-training athlete at camp", access: "Kwalipikadong class o gym membership", booking: "Mag-book ng coached session", programs: ["Functional Training", "Strength & Conditioning"], technical: "Aprubadong planong fit-out: rigs, platforms at functional-training equipment." },
      image: "/images/facilities/1st floor- crossfit area-v2.webp",
      imageAlt: "Architectural render ng nakalaang CrossFit-style training area",
    },
    {
      title: "Kumpletong fitness gym",
      body: "Sundin ang sarili mong strength plan o magdagdag ng accessory work bukod sa mga coached session.",
      availability: "at-launch",
      details: { audience: "Mga independent athlete at coaching client", access: "Kwalipikadong gym membership o pass", booking: "Open access sa member hours", programs: ["Strength & Conditioning", "Personal Coaching"], technical: "Strength equipment, cardio machines, at mga nakalaang accessory-work zone." },
      image: "/images/facilities/1st floor- gym area-v2.webp",
      imageAlt: "Architectural render ng fitness gym at strength equipment",
    },
    {
      title: "Malawak na outdoor space",
      body: "I-train ang bilis, carries at conditioning nang buong laki sa kapaligiran ng CamSur.",
      availability: "at-launch",
      details: { audience: "Mga endurance athlete, team, at malalaking grupo", access: "Kwalipikadong membership, pass, o camp", booking: "Kailangang mag-book para sa class at group blocks", programs: ["Endurance", "Functional Training"], technical: "673 m² para sa sprint work, sled push, carries at large-group programming." },
      image: "/images/programs/program-endurance.webp",
      imageAlt: "Outdoor conditioning session sa ilalim ng tropikal na langit",
    },
  ] satisfies FacilityZone[],
  planned: [
    {
      title: "HYROX-style Experience Lanes",
      body: "I-practice ang kumpletong race stations at transitions sa isang permanenteng performance setup.",
      availability: "planned",
      details: { audience: "Mga hybrid racer at competition camp", access: "Kukumpirmahin pa ang detalye ng access", booking: "Kailangang mag-book para sa program sessions", programs: ["Endurance", "Strength & Conditioning"], technical: "Lahat ng walong station, sled track na hindi bababa sa 25 m, at feature walls sa sled at rowing stations." },
    },
    {
      title: "Open-air training decks",
      body: "Mag-train sa labas na tanaw ang lawa at bundok mula sa itaas.",
      availability: "planned",
      details: { audience: "Maliliit na grupo at independent athlete", access: "Kukumpirmahin pa ang detalye ng access", booking: "Kukumpirmahin pa ang booking policy", programs: ["Functional Training", "Recovery & Mobility"], technical: "Mga nakaangat na open-air platform na kaisa ng tanawin." },
    },
  ] satisfies FacilityItem[],
  statsQuote: "Sadyang bukas at kita ang mga training space… ipinagdiriwang ang effort, at nabubuo ang komunidad sa sama-samang pagsisikap.",
  equipmentTitle: "Planong equipment fit-out",
  equipment: [
    { title: "Strength", items: ["Competition-grade na rigs at pull-up structures", "4 na commercial power rack", "12 Olympic barbell", "Mga set ng bumper plate", "Dumbbells 5–50kg", "Kettlebells 8–48kg", "6 na adjustable bench"] },
    { title: "Cardio", items: ["8 Concept2 RowErg", "6 Assault AirBike o BikeErg", "4 SkiErg", "4 treadmill"] },
    { title: "Functional", items: ["4 competition sled", "4 set ng 15m battle ropes", "12 plyo box (20/24/30\")", "20 wall ball (6–14kg)", "Medicine balls (3–15kg)"] },
    { title: "HYROX-style", items: ["8 sandbag (10/20/30kg)", "4 pares ng farmers-carry handles", "Isang custom na 25m sled push track"] },
  ],
};

export const RUNNING: Localized<typeof EN.RUNNING> = {
  title: "Running loop.",
  intro: "Tuloy-tuloy na daanan na kaisa ng kalikasan, iba-iba ang terrain.",
  items: [
    { title: "Signature outdoor trails", body: "Tumakbo o mag-hike sa mga sinukat na ruta sa distansya at hirap na bagay sa session mo.", availability: "planned", details: { audience: "Mga runner, hiker at camp group", access: "Kukumpirmahin pa ang detalye ng access", booking: "Kailangang mag-book para sa guided clinics", programs: ["Endurance", "Camps"], technical: "May markang circuits na may iba't ibang distansya, mapa, signage at iba-ibang terrain." } },
    { title: "Lakeside training loops", body: "Palakasin ang pace at aerobic capacity paikot sa Lago Del Rey.", availability: "planned", details: { audience: "Mga endurance athlete at run club", access: "Kukumpirmahin pa ang detalye ng access", booking: "Kailangang mag-book para sa club sessions", programs: ["Endurance", "Run Club"], technical: "Mga sinukat na loop na may distance markers at elevation profiles." } },
    { title: "Open water swim courses", body: "I-train ang distansya at kumpiyansa sa isang managed na open-water setting.", availability: "planned", details: { audience: "Mga bihasang swimmer at endurance athlete", access: "Access sa special sessions", booking: "Kailangang mag-book para sa supervised sessions", programs: ["Endurance", "Training Camps"], technical: "Mga nakatalagang swim course na may safety boats." } },
    { title: "Wellness trails", body: "Gamitin ang banayad na paggalaw sa pagsikat at paglubog ng araw para maka-recover sa pagitan ng mabibigat na session.", availability: "planned", details: { audience: "Lahat ng level at mga recovery guest", access: "Kukumpirmahin pa ang detalye ng access", booking: "Kailangang mag-book para sa guided hikes", programs: ["Recovery & Mobility", "Camps"], technical: "Mga low-intensity na nature route na planong gamitin sa pagsikat at paglubog ng araw." } },
  ] satisfies FacilityItem[],
};

const RECOVERY_TITLE = "Recovery-forward, hindi workout-forward.";
const RECOVERY_SUB = "Sa recovery nangyayari ang adaptation, hindi habang nagte-train. Bahagi ng core programming ang recovery, hindi opsyonal na dagdag.";

export const RECOVERY: Localized<typeof EN.RECOVERY> = {
  eyebrow: "Recovery",
  title: RECOVERY_TITLE,
  sub: RECOVERY_SUB,
  core: {
    title: "Core infrastructure",
    items: [
      { title: "Cold plunge pools", body: "May oras na cold-water immersion at guided rest sa pagitan ng rounds.", availability: "planned", details: { audience: "Mga atleta at camp group", access: "Recovery pass o kwalipikadong plan", booking: "Mag-reserve ng recovery slot", programs: ["Recovery & Mobility"], technical: "Nakalaang cold-immersion infrastructure para sa istrukturadong session." } },
      { title: "Hot plunge pools", body: "May oras na warm-water immersion para sa planong contrast circuit.", availability: "planned", details: { audience: "Mga recovery guest at training camp", access: "Recovery pass o kwalipikadong plan", booking: "Mag-reserve ng recovery slot", programs: ["Recovery & Mobility"], technical: "Hot-water infrastructure na dinisenyong kapares ng cold immersion." } },
      { title: "Nakalaang sauna", body: "Magdagdag ng kontroladong heat exposure sa sinadyang recovery routine.", availability: "at-launch", details: { audience: "Mga member at recovery guest", access: "Recovery pass o kwalipikadong plan", booking: "Mag-reserve ng recovery slot", programs: ["Recovery & Mobility"], technical: "Nakalaang heat facilities, may planong hiwalay na area para sa lalaki at babae." } },
      { title: "Mobility at breathwork", body: "Guided mobility, stretching at breathing practice sa mas tahimik na espasyo.", availability: "at-launch", details: { audience: "Lahat ng level", access: "Kwalipikadong class o recovery access", booking: "Kailangang mag-book para sa guided sessions", programs: ["Recovery & Mobility"], technical: "Nakalaang espasyo at equipment para sa mobility, stretching at breathwork." } },
    ] satisfies FacilityItem[],
  },
  volume: {
    title: "Ginawa para sa maraming tao",
    items: [
      { title: "Buong ikalawang palapag", body: "Mag-recover nang malayo sa ingay at galaw ng training floor.", availability: "at-launch", details: { audience: "Mga member, bisita at camp group", access: "Recovery pass o kwalipikadong plan", booking: "Maaaring kailangang mag-book para sa bawat modality", programs: ["Recovery & Mobility", "Training Camps"], technical: "Isang nakalaang wellness level na may daanang planado para sa sabay-sabay na paggamit." } },
      { title: "Maraming treatment room", body: "Mag-book ng nakatutok na masahe, bodywork, at recovery treatments.", availability: "planned", details: { audience: "Mga atletang kailangan ng indibidwal na treatment", access: "Treatment add-on", booking: "Kailangang mag-book", programs: ["Personal Coaching", "Recovery & Mobility"], technical: "Hiwalay na kuwarto para sa pribadong hands-on na treatment." } },
      { title: "Hyperbaric chamber", body: "Gumamit ng specialist recovery modality pagkatapos ng tamang screening.", availability: "planned", details: { audience: "Mga na-screen na recovery client", access: "Specialist session add-on", booking: "Kailangan ng screening at booking", programs: ["Recovery & Mobility"], technical: "Ang hyperbaric oxygen equipment ay bahagi pa rin ng plano para sa pasilidad sa hinaharap." } },
      { title: "Gradual cooling rooms", body: "Lumipat nang ligtas sa pagitan ng init, lamig, at pahinga sa contrast protocols.", availability: "planned", details: { audience: "Mga gumagamit ng contrast therapy", access: "Recovery pass o kwalipikadong plan", booking: "Mag-reserve ng recovery slot", programs: ["Recovery & Mobility"], technical: "Mga espasyong pang-transition ng temperatura para sa ginagabayang contrast routines." } },
    ] satisfies FacilityItem[],
  },
  quote: "Planado ito bilang gumaganang recovery infrastructure para sa mga member, bisita at camp group, hindi dekorasyong spa.",
  gridTitle: "Recovery modalities",
  rituals: { title: "Recovery rituals", body: "Contrast therapy path: cold plunge → hot tub → pahinga. Ginagabayang breathwork sessions at istrukturadong recovery protocols. Gawing sistematiko ang recovery, hindi basta-basta." },
  launchEquipment: {
    title: "Recovery equipment sa launch",
    items: ["Commercial ice bath (4–6 na tao)", "Outdoor-rated na infrared sauna (6–8 na tao)", "Massage guns, foam rollers, resistance bands, stretching mats, at yoga props"],
  },
  pricingLink: { label: "Tingnan ang presyo ng recovery", href: "/membership/price-guide#recovery-pricing" },
};

export const CONTRAST_CIRCUIT: Localized<typeof EN.CONTRAST_CIRCUIT> = {
  eyebrow: "Para sa first-timers",
  title: "Panimulang contrast circuit.",
  intro: "Pangkalahatang gabay para sa unang session sa sauna at ice bath, hindi protocol ng BaseCamp. Karaniwang range sa industriya ang mga temperatura, hindi settings ng BaseCamp: kukumpirmahin ng staff ang settings sa mismong araw.",
  steps: [
    { title: "Sauna · 10–15 min", body: "Magsimula sa mas maikli. Karaniwang nasa 70–100°C ang tradisyonal na sauna, at nasa 45–65°C ang infrared sauna." },
    { title: "Pahinga · 2–5 min", body: "Lumabas, magpalamig sa normal na temperatura, uminom ng kaunting tubig at hayaang kumalma ang paghinga." },
    { title: "Ice bath · 1–3 min", body: "Karaniwang nasa 10–15°C ang ice bath. Dahan-dahang lumubog, panatilihing nasa ibabaw ng tubig ang ulo at huminga nang mahaba at mabagal." },
    { title: "Pahinga · 5–10 min", body: "Magpatuyo, hayaang uminit nang natural ang katawan at uminom ng tubig bago ang susunod na round." },
    { title: "Ulitin · 2–3 round", body: "Sapat na ang dalawa o tatlong round sa unang session. Tumigil agad kung nahihilo ka, namamanhid o masama ang pakiramdam." },
  ] satisfies FacilityItem[],
};

export const SOCIAL: Localized<typeof EN.SOCIAL> = {
  title: "Social at lounge.",
  items: [
    { title: "Café at social hub", body: "Mag-refuel, makipagkita sa training partners, at manatiling konektado kahit tapos na ang workout.", availability: "planned", details: { audience: "Mga member, bisita at kasama nila", access: "Public areas; hiwalay ang bayad sa mga bibilhin", booking: "Hindi kailangang mag-book para sa pangkalahatang gamit", programs: ["Events", "Training Camps"], technical: "Pagkain, inumin at social seating na planado batay sa performance nutrition." } },
    { title: "Yoga at movement studio", body: "Mag-practice ng mobility at mind-body work malayo sa main training floor.", availability: "phase-2", details: { audience: "Lahat ng level", access: "Kwalipikadong class o recovery plan", booking: "Kailangang mag-book para sa mga class", programs: ["Recovery & Mobility"], technical: "Nakalaang studio space para sa yoga, mobility at complementary movement." } },
    { title: "Mga event at workshop", body: "Matuto ng bagong skills at makipag-ugnayan sa mga clinic, seminar, at pagtitipon.", availability: "planned", details: { audience: "Mga member, team at ang lokal na komunidad", access: "Depende sa event", booking: "Kailangang mag-register sa event", programs: ["Events", "Workshops"], technical: "Flexible na gathering areas para sa edukasyon at community programming." } },
    { title: "Outdoor integration", body: "Gumalaw, magpahinga, at makihalubilo sa mga malilim na landscaped area.", availability: "at-launch", details: { audience: "Lahat ng bisita", access: "Kasama sa site access", booking: "Hindi kailangang mag-book", programs: ["Lahat ng BaseCamp experience"], technical: "Pinagdudugtong ng tanawin ang indoor, semi-covered at outdoor na public spaces." } },
    { title: "Mas mahabang pananatili", body: "Phase 2 concept para sa camp guests at mas mahabang stay; TBC pa ang eksaktong access at inclusions.", availability: "phase-2", details: { audience: "Mga camp guest at long-stay na bisita", access: "Phase 2 · kukumpirmahin pa ang access", booking: "Inquiry only hanggang makumpirma ang petsa at stay", programs: ["Training Camps", "Visitor Experiences"], technical: "Bahagi ng Phase 2 plan ang mga long-dwell space." } },
  ] satisfies FacilityItem[],
};

export const FUEL: Localized<typeof EN.FUEL> = {
  eyebrow: "Fuel",
  title: "Pagkaing Pinoy para sa buong training day.",
  line: "Planong café menu na nakatuon sa pamilyar na putahe, praktikal na serving at malinaw na ingredients.",
  label: "Planong konsepto ng café menu",
  columns: [
    { title: "Mga pagkaing Pinoy", items: ["Adobo na may pagpipiliang protein", "Sinigang na may seasonal na gulay"] },
    { title: "Lokal na ingredients", items: ["Ube-based na snacks", "Malunggay greens", "Calamansi drinks"] },
    { title: "Mga lutuing Bicolano", items: ["Laing na kaunti ang mantika", "Mga lutong may gata", "Sili"] },
  ],
  chips: ["Mga pagpipiliang hydration", "Fermented na pagkain (burong mustasa)", "Protein-forward na snacks", "Impormasyon sa ingredients at allergens"],
};

export const SIGNATURE: Localized<typeof EN.SIGNATURE> = {
  eyebrow: "Signature spaces",
  title: "Mga espasyong may malinaw na karakter.",
  items: [
    { title: "HYROX-style feature walls" },
    { title: "Finish gates", body: "LED display ng oras at pangalan" },
    { title: "Ice bath pits", body: "Sculptural na konkreto, lawa sa likuran" },
    { title: "Scenic open gym decks", body: "360° na tanawin" },
    { title: "Rope climb sa ibabaw ng tubig" },
    { title: "Floating training platforms" },
    { title: "Hill sprint frame" },
    { title: "Sauna na may glass walls", body: "Sunset sauna" },
  ].map((i) => ({ ...i, availability: "planned" as const })) satisfies FacilityItem[],
  av: {
    title: "Audio-visual",
    body: "Planong malalaking display, programmable LEDs at zoned audio.",
    quote: "Event atmosphere ang design target nang hindi pinalalabas na naka-install na ito ngayon.",
  },
};

export const ALL_WEATHER: Localized<typeof EN.ALL_WEATHER> = {
  eyebrow: "All-weather",
  title: "Planado para sa tropikal na kondisyon.",
  items: [
    { title: "Outdoor at semi-covered na zones", body: "May opsyon para sa araw at ordinaryong ulan; may closure pa rin sa matinding panahon" },
    { title: "Disenyong inuuna ang lilim", body: "Planong malalalim na bubong at mga halaman" },
    { title: "Puwedeng mag-train sa gabi", body: "Planong task lighting para sa training zones at ambient lighting para sa mga daanan" },
    { title: "Mga inuman ng tubig", body: "Kukumpirmahin ang mga lokasyon bago magbukas" },
    { title: "First aid", body: "Kukumpirmahin ang mga lokasyon at operating plan bago magbukas" },
  ] satisfies FacilityItem[],
};

export const GALLERY: Localized<typeof EN.GALLERY> = {
  eyebrow: "Gallery",
  title: "Ginawang maganda sa camera",
  body: "Silipin ang mga training, welcome, work, at changing space sa unang palapag na planado para sa BaseCamp CamSur.",
  images: [
    { src: "/images/facilities/1st floor- lobby-v2.webp", alt: "Architectural render ng lobby at reception ng BaseCamp", wide: true },
    { src: "/images/facilities/1st floor- gym area-v2.webp", alt: "Architectural render ng fitness gym ng BaseCamp" },
    { src: "/images/facilities/1st floor- crossfit area-v2.webp", alt: "Architectural render ng CrossFit-style training area ng BaseCamp" },
    { src: "/images/facilities/1st floor- cafeteria-v2.webp", alt: "Architectural render ng cafeteria at communal seating ng BaseCamp" },
    { src: "/images/facilities/1st floor- yoga-v2.webp", alt: "Architectural render ng yoga at movement studio ng BaseCamp" },
    { src: "/images/facilities/1st floor- office area-v2.webp", alt: "Architectural render ng office area ng BaseCamp" },
    { src: "/images/facilities/1st floor- cctv room.jpg", alt: "Architectural render ng CCTV operations room ng BaseCamp" },
    { src: "/images/facilities/1st floor- men's locker room-v2.webp", alt: "Architectural render ng locker room ng mga lalaki" },
    { src: "/images/facilities/1st floor- men's shower room-v2.webp", alt: "Architectural render ng shower room ng mga lalaki" },
    { src: "/images/facilities/1st floor- men's rest room-v2.webp", alt: "Architectural render ng CR ng mga lalaki" },
    { src: "/images/facilities/1st floor- women's locker room-v2.webp", alt: "Architectural render ng locker room ng mga babae" },
    { src: "/images/facilities/1st floor- women's rest room-v2.webp", alt: "Architectural render ng CR ng mga babae" },
    { src: "/images/facilities/1st floor- toilet room-v2.webp", alt: "Architectural render ng accessible na CR sa unang palapag" },
  ],
  quote: "Bawat kuwarto ay sumusuporta sa buong training day.",
};

/* ---------- Stage-3 sub-page heroes ---------- */
export const TRAINING_HERO: FacilityHero = {
  eyebrow: "",
  title: "Mga training zone.",
  intro: "Functional, strength, at outdoor zones, running loop sa gitna ng kalikasan, at mga espasyong dinisenyo para sa kahit anong panahon.",
  image: "/images/facilities/1st floor- crossfit area-v2.webp",
  imageAlt: "Architectural render ng CrossFit-style training area ng BaseCamp",
};

export const RECOVERY_HERO: FacilityHero = {
  eyebrow: "",
  title: RECOVERY_TITLE,
  intro: RECOVERY_SUB,
  image: "/images/facilities/2F Plunge.webp",
  imageAlt: "Architectural render ng recovery level at plunge pools ng BaseCamp",
};

export const LIFESTYLE_HERO: FacilityHero = {
  eyebrow: "",
  title: "Mga social space na phased ang pagbubukas.",
  intro: "Nakaplano sa launch ang lobby at changing spaces; planned ang café at work area, at Phase 2 ang extended-stay programming.",
  image: "/images/facilities/1st floor- cafeteria-v2.webp",
  imageAlt: "Architectural render ng cafeteria at social space ng BaseCamp",
};

export const FACILITIES_CTA: Localized<typeof EN.FACILITIES_CTA> = { eyebrow: "Silipin mo", title: "Damhin ang espasyo.", body: "Sumali sa early access para makatanggap ng anunsyo ng preview at tour kapag available na.", label: "Mag-register para sa preview" };

/* ---------- Interior rooms ---------- */
const f1 = (name: string) => `/images/facilities/1st floor- ${name}-v2.webp`;
const f2 = (name: string) => `/images/facilities/2F ${name}.webp`;

export const ROOMS = {
  crossfit: { title: "CrossFit-style area", body: "Rigs, platforms, bukas na sahig.", specs: ["Plano: 4 na sled", "25 m sled track", "20 wall ball"], image: f1("crossfit area"), imageAlt: "Render ng CrossFit-style training area ng BaseCamp" },
  gym: { title: "Fitness gym", body: "Strength at cardio, open access.", specs: ["Plano: 4 na rack", "12 barbell", "22 cardio machine"], image: f1("gym area"), imageAlt: "Render ng fitness gym ng BaseCamp" },
  yoga: { title: "Yoga studio", body: "Mag-stretch, huminga, mag-reset.", image: f1("yoga"), imageAlt: "Render ng yoga at movement studio ng BaseCamp" },
  lobby: { title: "Lobby", body: "Mag-check in at makipagkita.", image: f1("lobby"), imageAlt: "Render ng lobby at reception ng BaseCamp", availability: "at-launch" },
  cafe: { title: "Café", body: "Nakaplanong food-and-drink space; TBC pa ang operator at petsa ng pagbubukas.", image: f1("cafeteria"), imageAlt: "Render ng cafeteria ng BaseCamp", availability: "planned" },
  work: { title: "Work area", body: "Nakaplanong work area; TBC pa ang access details.", image: f1("office area"), imageAlt: "Render ng work area ng BaseCamp", availability: "planned" },
  lockersW: { title: "Lockers ng babae", body: "Mag-iwan ng gamit, magbihis, go.", image: f1("women's locker room"), imageAlt: "Render ng locker room ng mga babae", availability: "at-launch" },
  lockersM: { title: "Lockers ng lalaki", body: "Mag-iwan ng gamit, magbihis, go.", image: f1("men's locker room"), imageAlt: "Render ng locker room ng mga lalaki", availability: "at-launch" },
  showers: { title: "Showers", body: "Magbanlaw at mag-reset.", image: f1("men's shower room"), imageAlt: "Render ng shower room", availability: "at-launch" },
  plunge: { title: "Plunge pools", body: "Mainit at malamig, magkatabi.", specs: ["Planong fit-out", "Launch ice bath: 4–6 na tao"], image: f2("Plunge"), imageAlt: "Render ng mainit at malamig na plunge pools" },
  hyperbaric: { title: "Hyperbaric chamber", body: "Oxygen therapy, may screening muna.", image: f2("New Hyperbaric"), imageAlt: "Render ng kuwarto ng hyperbaric chamber" },
  therapy: { title: "Therapy rooms", body: "Masahe at bodywork.", image: f2("Therapy"), imageAlt: "Render ng isang treatment room" },
  recoveryLounge: { title: "Recovery lounge", body: "Magpahinga sa pagitan ng mga session.", specs: ["Nakalaang ikalawang palapag"], image: f2("New Lobby"), imageAlt: "Render ng lounge sa recovery level" },
  recoveryShowers: { title: "Recovery showers", body: "Nasa mismong recovery level.", image: f2("Shower"), imageAlt: "Render ng mga shower sa recovery level" },
} satisfies Record<keyof typeof EN.ROOMS, Room>;

/** Gallery order: first floor, then the recovery level (same order as the English list). */
export const INTERIOR_GALLERY: Room[] = [
  ROOMS.lobby, ROOMS.crossfit, ROOMS.gym, ROOMS.yoga, ROOMS.cafe, ROOMS.work, ROOMS.lockersW, ROOMS.lockersM, ROOMS.showers,
  ROOMS.recoveryLounge, ROOMS.plunge, ROOMS.hyperbaric, ROOMS.therapy, ROOMS.recoveryShowers,
];
