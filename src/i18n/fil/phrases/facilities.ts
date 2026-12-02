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
  "Sauna and ice bath at launch; planned recovery rooms and therapy spaces.": "Sauna at ice bath sa pagbubukas; planado ang mga recovery room at therapy space.",
  "Lobby, café, work area and lockers.": "Lobby, café, work area at lockers.",
  "Rendered interior of the BaseCamp gym with cardio and strength equipment": "Render ng loob ng BaseCamp gym na may cardio at strength equipment",
  "Rendered BaseCamp recovery level with hot and cold plunge pools": "Render ng recovery level ng BaseCamp na may mainit at malamig na plunge pools",
  "Rendered BaseCamp cafeteria with communal tables and warm timber finishes": "Render ng cafeteria ng BaseCamp na may mahahabang mesa at mainit na kulay ng kahoy",

  // ---------- /facilities/training ----------
  "Training zones": "Mga training zone",
  "Inside the BaseCamp CamSur training floor: a CrossFit-style area, a complete fitness gym, a yoga studio, and the planned equipment.":
    "Silipin ang training floor ng BaseCamp CamSur: CrossFit-style na area, kumpletong fitness gym, yoga studio, at ang mga nakaplanong equipment.",
  "Two indoor rooms.\nA 673 m² outdoor zone.\nOne connected training floor.": "Dalawang indoor room.\n673 m² na outdoor zone.\nIsang konektadong training floor.",
  "Zones": "Mga zone",
  "Strength & cardio": "Strength at cardio",
  "Racks, barbells, bikes and rowers. Open access.": "Racks, barbells, bikes at rowers. Open access.",
  "Functional & HYROX-style": "Functional at HYROX-style",
  "Sleds, ropes, wall balls and sandbags.": "Sleds, ropes, wall balls at sandbags.",
  "Approved design target": "Aprubadong design target",
  "The planned equipment fit-out.": "Ang planong equipment fit-out.",
  "These are approved fit-out quantities, not a claim that equipment is already installed. Counts are verified again before opening.":
    "Aprubadong dami para sa fit-out ang mga ito, hindi pahayag na naka-install na ang equipment. Ive-verify ulit ang bilang bago magbukas.",

  // ---------- /facilities/recovery ----------
  "BaseCamp CamSur recovery: sauna and ice bath at launch, screened advanced therapies planned, clear access prices, safety guidance and a starter contrast circuit.":
    "Recovery sa BaseCamp CamSur: sauna at ice bath sa pagbubukas, planadong advanced therapies na may screening, malinaw na presyo ng access, safety guidance at panimulang contrast circuit.",
  "Cold. Heat. Contrast.\nA full recovery level.\nBuilt for camp volume.": "Lamig. Init. Contrast.\nIsang buong recovery level.\nKayang-kaya ang dami ng camp.",
  "Medical disclaimer": "Medical disclaimer",
  "Access & pricing": "Access at presyo",
  "Use recovery your way.": "Piliin ang paraan ng recovery mo.",
  "Sauna and ice bath open with the launch offer. Advanced modalities stay marked Planned until the equipment, provider and screening process are ready.":
    "Kasama sa launch offer ang sauna at ice bath. Mananatiling may label na Planned ang advanced modalities hanggang handa ang equipment, provider at screening process.",
  "See the full price guide": "Tingnan ang buong price guide",
  "Single session": "Isang session",
  "Five-session bundle": "Bundle na limang session",
  "Premium membership": "Premium membership",
  "{price} per month, including four monthly credits for launch sauna or ice-bath sessions. Planned therapies are included only after confirmation.":
    "{price} bawat buwan, kasama ang apat na buwanang credit para sa launch sauna o ice-bath sessions. Isasama lang ang planned therapies kapag nakumpirma na.",
  "Includes four monthly launch sauna or ice-bath credits; planned therapies remain TBC.": "May apat na buwanang launch sauna o ice-bath credits; TBC pa ang planned therapies.",
  "How to book": "Paano mag-book",
  "Choose Appointment on the booking form and request a recovery slot. Live slot booking opens when operating hours are confirmed.":
    "Piliin ang Appointment sa booking form at humiling ng recovery slot. Magbubukas ang live slot booking kapag kumpirmado na ang operating hours.",

  // ---------- /facilities/lifestyle ----------
  "Lounge, café & lockers": "Lounge, café at lockers",
  "BaseCamp CamSur lifestyle plan: lobby, lockers and showers at launch; café and work area planned; extended-stay programming in Phase 2.":
    "Plano ng lifestyle spaces sa BaseCamp CamSur: lobby, lockers at showers sa launch; planned ang café at work area; Phase 2 ang extended-stay programming.",
  "Lobby and lockers at launch.\nCafé and work area planned.\nExtended stays in Phase 2.": "Lobby at lockers sa launch.\nPlanned ang café at work area.\nPhase 2 ang extended stays.",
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
  "Stop the session, alert a team member and call emergency services when symptoms are severe or do not settle.":
    "Itigil ang session, sabihan ang team member at tumawag sa emergency services kapag malubha o hindi humuhupa ang sintomas.",
  "Recovery rules": "Mga patakaran sa recovery",
  "Online booking age": "Edad para sa online booking",
  "You must be 18 or older to request and pay online. Participation rules for under-18s are still to be confirmed.":
    "Kailangan ay 18 pataas para mag-request at magbayad online. Kukumpirmahin pa ang participation rules para sa wala pang 18.",
  "Session limits": "Limitasyon bawat session",
  "Time limits and water and air temperatures for each session.": "Limitasyon sa oras, at temperatura ng tubig at hangin para sa bawat session.",
};
