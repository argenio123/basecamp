// Draft translations — to be reviewed by a native speaker.
// Filipino t() phrases for the facilities pages/components (same rules as ../phrases.ts). One file per section so
// sections can be localised in parallel without merge conflicts.
// Room names, "gym", "sauna", "cold plunge", "hyperbaric", "locker", "recovery level" and HYROX stay English
// (GLOSSARY.md). Phrases left out on purpose fall back to English: the slide eyebrows "Recovery", "Social" and
// "Amenities" (not shown on screen) and the showcase labels "Training floor" / "Recovery level".
export const PHRASES_FACILITIES: Readonly<Record<string, string>> = {
  // ---------- /facilities ----------
  "Facilities": "Mga Pasilidad",
  "The planned BaseCamp CamSur facility in Camarines Sur: modern tropical design, 673 square meters of outdoor training, a recovery level, and spaces to stay longer.":
    "Ang planong pasilidad ng BaseCamp CamSur sa Camarines Sur: modern tropical na disenyo, 673 square meters ng outdoor training, isang recovery level, at mga lugar para magtagal.",
  "Training zones.\nA recovery level.\nSpaces to stay longer.": "Mga training zone.\nIsang buong recovery level.\nMga lugar para magtagal.",
  "Explore the facility": "Libutin ang pasilidad",
  "Train. Recover. Stay.": "Mag-train. Mag-recover. Magtagal.",
  "Two floors. One connected space.": "Dalawang palapag. Iisang konektadong espasyo.",
  "CrossFit-style area, gym and yoga studio.": "CrossFit-style na area, gym at yoga studio.",
  "Plunge pools, hyperbaric and therapy rooms.": "Plunge pools, hyperbaric at mga therapy room.",
  "Lobby, café, work area and lockers.": "Lobby, café, work area at lockers.",
  "Rendered interior of the BaseCamp gym with cardio and strength equipment": "Render ng loob ng BaseCamp gym na may cardio at strength equipment",
  "Rendered BaseCamp recovery level with hot and cold plunge pools": "Render ng recovery level ng BaseCamp na may mainit at malamig na plunge pools",
  "Rendered BaseCamp cafeteria with communal tables and warm timber finishes": "Render ng cafeteria ng BaseCamp na may mahahabang mesa at mainit na kulay ng kahoy",

  // ---------- /facilities/training ----------
  "Training zones": "Mga training zone",
  "Inside the BaseCamp CamSur training floor: a CrossFit-style area, a complete fitness gym, a yoga studio, and the planned equipment.":
    "Silipin ang training floor ng BaseCamp CamSur: CrossFit-style na area, kumpletong fitness gym, yoga studio, at ang mga nakaplanong equipment.",
  "Lift. Move. Sweat.\nTwo rooms at launch.\nAll under one roof.": "Buhat. Galaw. Pawis.\nDalawang kuwarto sa pagbubukas.\nLahat sa iisang bubong.",
  "Zones": "Mga zone",
  "Strength & cardio": "Strength at cardio",
  "Racks, barbells, bikes and rowers. Open access.": "Racks, barbells, bikes at rowers. Open access.",
  "Functional & HYROX": "Functional at HYROX",
  "Sleds, ropes, wall balls and sandbags.": "Sleds, ropes, wall balls at sandbags.",

  // ---------- /facilities/recovery ----------
  "The BaseCamp CamSur recovery level as designed: sauna and ice bath at launch, with plunge pools, a hyperbaric chamber and therapy rooms planned, plus a recovery lounge, showers and a starter contrast circuit.":
    "Ang recovery level ng BaseCamp CamSur ayon sa disenyo: sauna at ice bath sa pagbubukas, at nakaplano ang plunge pools, hyperbaric chamber at mga therapy room, kasama ang recovery lounge, mga shower at panimulang contrast circuit.",
  "Cold. Heat. Contrast.\nA full recovery level.\nBuilt for camp volume.": "Lamig. Init. Contrast.\nIsang buong recovery level.\nKayang-kaya ang dami ng camp.",

  // ---------- /facilities/lifestyle ----------
  "Lounge, café & lockers": "Lounge, café at lockers",
  "Inside BaseCamp CamSur beyond the workout: the lobby, café, work area, locker rooms, and showers.":
    "Ang BaseCamp CamSur lampas sa workout: ang lobby, café, work area, mga locker room, at mga shower.",
  "Lobby. Café. Lockers.\nEverything in one place.\nMade to stay longer.": "Lobby. Café. Lockers.\nLahat nasa iisang lugar.\nGinawa para magtagal ka.",
  "Changing": "Bihisan",
  "Shared spaces": "Mga shared space",

  // ---------- components/facilities (FacilityCardFacts, facts.ts) ----------
  "Best for": "Bagay para sa",
  "Member access": "Access ng member",
  "Booking": "Booking",
  "Related programs": "Kaugnay na programs",
  "Technical detail": "Teknikal na detalye",
  "Recovery modalities": "Recovery modalities",
  "Recovery": "Recovery",
  "At launch": "Sa pagbukas",
  "Phase 2 or planned": "Phase 2 o nakaplano",
  // ---------- /facilities/recovery (safety) ----------
  "Safety first": "Kaligtasan muna",
  "Before heat or cold.": "Bago ang init o lamig.",
  "Sauna and cold water are strong stimuli. Read this before your first session.": "Malakas ang epekto ng sauna at malamig na tubig sa katawan. Basahin ito bago ang unang session mo.",
  "Check with your doctor first if you are pregnant or have a heart condition, high or low blood pressure, or another medical condition.":
    "Kumonsulta muna sa doktor kung buntis ka o may sakit sa puso, mataas o mababang presyon, o iba pang kondisyong medikal.",
  "Skip the sauna and ice bath after alcohol, or if you feel unwell.": "Huwag munang mag-sauna o mag-ice bath kung nakainom ka ng alak, o kung masama ang pakiramdam mo.",
  "Drink water before and after, and get out straight away if you feel dizzy, faint or numb.":
    "Uminom ng tubig bago at pagkatapos, at umahon agad kapag nahihilo ka, parang hihimatayin, o namamanhid.",
  "Tell a team member at once if you or anyone near you feels unwell.": "Sabihan agad ang team member kung masama ang pakiramdam mo o ng sinumang malapit sa iyo.",
  "Recovery rules": "Mga patakaran sa recovery",
  "The youngest age allowed in the sauna and ice bath.": "Ang pinakabatang edad na puwede sa sauna at ice bath.",
  "Session limits": "Limitasyon bawat session",
  "Time limits and water and air temperatures for each session.": "Limitasyon sa oras, at temperatura ng tubig at hangin para sa bawat session.",
};
