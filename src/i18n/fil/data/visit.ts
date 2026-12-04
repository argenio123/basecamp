// Filipino draft of src/data/visit.ts. Same export names; images are identical to the English file.
import type * as EN from "@/data/visit";
import type { VisitItem } from "@/data/visit";
import { WEEK_IN_PILI as EN_WEEK_IN_PILI } from "@/data/visit";
import type { Localized } from "../localized";

// ---------- /visit (overview) ----------
export const VISIT_META: Localized<typeof EN.VISIT_META> = {
  title: "Bumisita",
  description: "Planuhin ang pagbisita mo sa BaseCamp CamSur sa Pili, Camarines Sur: address, mapa, at direksyon, may flights papuntang Naga o Legazpi, car rental, at van transfers. Madaling puntahan mula Manila.",
};

export const VISIT_HERO: Localized<typeof EN.VISIT_HERO> = {
  title: "Tara, mag-train tayo.",
  intro: "Nasa Pili, Camarines Sur ang BaseCamp CamSur, madaling puntahan mula Manila. Ganito kami mahahanap.",
  image: "/images/programs/generated/endurance.webp",
  imageAlt: "Atletang tumatakbo sa curved treadmill sa open-air gym na may mga bundok sa likod",
};

export const VISIT_GLANCE: Localized<typeof EN.VISIT_GLANCE> = {
  summary: "Lumipad papuntang Naga o Legazpi.\nMagbiyahe papuntang Pili.\nMag-train sa BaseCamp.",
};

export const GETTING_THERE: Localized<typeof EN.GETTING_THERE> = {
  eyebrow: "Paano pumunta",
  title: "Hanapin ang BaseCamp.",
  directionsLabel: "Kunin ang direksyon",
  line: "Madaling puntahan mula Manila.",
  airports: "Naga o Legazpi",
  hereLabel: "Paano pumunta at magkano ang biyahe",
  options: [
    { title: "Flights papuntang Naga o Legazpi", body: "May mga airline na lumilipad sa parehong airport." },
    { title: "Car rental", body: "Mga serbisyo ng car rental." },
    { title: "Van transfers", body: "Mga operator ng van transfer." },
    { title: "Villa Del Rey shuttle", body: "Shuttle sa pagitan ng Villa Del Rey, ang aming partner stay, at BaseCamp para sa mga camp guest. Kukumpirmahin ang oras kasama ng camp booking mo." },
  ] satisfies VisitItem[] as VisitItem[],
};

export const VISIT_CTA: Localized<typeof EN.VISIT_CTA> = { eyebrow: "Planuhin ang pagbisita mo" };

// ---------- /visit/why-camsur ----------
export const WHY_META: Localized<typeof EN.WHY_META> = {
  title: "Bakit CamSur",
  description: "Mag-train buong taon sa Camarines Sur, kasama ang mga freshwater lake, forest trail, at bulubunduking terrain.",
};

export const WHY_HERO: Localized<typeof EN.WHY_HERO> = {
  title: "Mag-train kung saan lumalaban ang kalikasan.",
  intro: "Lawa, gubat, at bundok, hindi beach.",
  image: "/images/visit/generated/why-camsur-basecamp-community.webp",
  imageAlt: "Mga atleta at bisitang nagtitipon sa cafeteria at lounge ng BaseCamp CamSur",
};

export const WHY_GLANCE: Localized<typeof EN.WHY_GLANCE> = {
  summary: "Freshwater, hindi beach.\nTraining buong taon.\nConditioning sa lawa.",
  eyebrow: "Bakit CamSur",
};

export const WHY_STATS_INTRO: Localized<typeof EN.WHY_STATS_INTRO> = "Pinagsasama ng CamSur ang maaasahang kondisyon sa labas, freshwater training, bulubunduking terrain, at praktikal na access sa pamamagitan ng mga kalapit na regional airport.";

export const WHY_STATS: Localized<typeof EN.WHY_STATS> = [
  { value: "365", label: "Mag-train sa labas buong taon, may mainit na panahon at mahahabang araw na puwedeng pag-training-an." },
  { value: "Lawa", label: "Swak ang freshwater sa open-water swimming, paddling, wakeboarding, at low-impact conditioning." },
  { value: "Presko", label: "Mas kalmadong umaga at hangin ng bundok ang nagpapagaan sa mas mahahabang endurance session." },
  { value: "Malapit", label: "Lumipad via Naga o Legazpi, tapos magbiyahe sa kalsada papuntang BaseCamp sa Pili." },
];

export const WHY_CONTRAST: Localized<typeof EN.WHY_CONTRAST> = {
  eyebrow: "Bakit ito epektibo",
  title: "Swak para sa training.",
  intro: "Nagdadagdag ang tanawin ng kapaki-pakinabang na variety sa training nang hindi inilalayo ang mga atleta sa BaseCamp.",
  items: [
    { title: "Freshwater", body: "Ang kalmadong tubig sa loob ng lupain ay kontroladong setting para sa open-water swims, paddle session, at recovery days." },
    { title: "Kabundukan", body: "Ang mga kalapit na trail at mahahabang akyatin ay nagdadagdag ng elevation, teknikal na terrain, at aerobic variety sa bawat camp." },
    { title: "Buong taon", body: "Dahil sa tropikal na klima ng CamSur, praktikal ang outdoor session sa bawat season, mula sunrise conditioning hanggang evening runs." },
  ],
};

// ---------- /visit/camps ----------
export const CAMPS_META: Localized<typeof EN.CAMPS_META> = {
  title: "Camps at Trips",
  description: "Mga Phase 2 camp concept at group-trip inquiry sa BaseCamp CamSur. TBC pa ang petsa, facilitator, provider at final inclusions.",
};

export const CAMPS_HERO: Localized<typeof EN.CAMPS_HERO> = {
  title: "Mag-train nang todo. Magtagal pa.",
  intro: "Mga Phase 2 camp concept para sa grupo. Inquiry lang; TBC pa ang petsa, facilitator, provider at final inclusions.",
  image: "/images/visit/generated/camps-and-trips-arrival.webp",
  imageAlt: "Mga guest ng training camp na dumarating dala ang kanilang travel bags at sinasalubong ang kanilang coach",
};

export const CAMPS_GLANCE: Localized<typeof EN.CAMPS_GLANCE> = {
  summary: "Phase 2 concepts.\nInquiry lang.\nTBC pa ang detalye.",
};

export const CAMPS: Localized<typeof EN.CAMPS> = {
  eyebrow: "Bakit mag-camp sa BaseCamp · 4 na benepisyo",
  title: "Higit pa sa training trip.",
  caption: "BaseCamp camps at trips · Phase 2 inquiry",
  benefits: [
    { title: "Kumpirmado muna ang programme", body: "Kukumpirmahin ang training format, facilitator, petsa at final inclusions bago tanggapin ang booking.", image: "/images/visit/generated/basecamp-camp-group.webp" },
    { title: "Recovery access ayon sa package", body: "Maaaring isama ang launch sauna o ice-bath access; TBC pa ang iba pang therapy at provider.", image: "/images/facilities/2F Plunge.webp" },
    { title: "CamSur sa harap mo mismo", body: "Mga trail, bundok, at sariwang tubig malapit sa camp.", image: "/images/visit/generated/why-camsur-lake-training.webp" },
    { title: "Mag-train bilang iisang crew", body: "Mag-train, kumain, at manatili kasama ang grupo mo.", image: "/images/membership/generated/founding-members-community.webp" },
  ],
  flowEyebrow: "Ang camp experience",
  flowTitle: "Train. Explore. Recover.",
  flowNote: "Illustrative Phase 2 flow lang. Kukumpirmahin ang final itinerary at facilitator para sa bawat inquiry.",
  flow: [
    { value: "Dumating", label: "Kilalanin ang kumpirmadong camp contact at mag-settle in." },
    { value: "Mag-train", label: "Sundin ang kumpirmadong group session plan." },
    { value: "Mag-explore", label: "Tumakbo sa trails at lumangoy sa sariwang tubig." },
    { value: "Mag-recover", label: "Gamitin ang recovery access na nakumpirma sa package mo." },
  ],
};

export const CAMPS_CTA: Localized<typeof EN.CAMPS_CTA> = { eyebrow: "Camps at trips" };

export const CAMPS_WHO: Localized<typeof EN.CAMPS_WHO> = {
  eyebrow: "Para kanino",
  title: "Para kanino ang camps.",
  intro: "Para sa mga atletang bumibiyahe at mga team na sabay na nagte-train.",
  items: [
    { title: "Mga bumibiyaheng atleta", body: "Mag-register ng interes sa Phase 2 weekend o five-day concept; TBC pa ang petsa at facilitator." },
    { title: "Mga atletang nakatutok sa race", body: "Magtanong tungkol sa HYROX-style clinic o technique-workshop concept; TBC pa ang final format." },
    { title: "Mga lokal na atleta", body: "Training-only na weekend camp para sa mga atletang hindi na kailangan ng kuwarto." },
    { title: "Mga team at club", body: "Mag-train, kumain, at manatili kasama ang grupo mo." },
  ] satisfies VisitItem[],
  groupsLabel: "May kasamang grupo? Tingnan ang mga grupo at team",
};

export const CAMPS_COMPARE: Localized<typeof EN.CAMPS_COMPARE> = {
  eyebrow: "Ikumpara",
  title: "Magkakatabi.",
  intro: "Lahat ng aprubadong presyo ng package sa iisang table. Kukumpirmahin ng team ang mga petsa at availability.",
  caption: "Paghahambing ng mga camp package",
  length: "Haba",
  price: "Presyo",
  usd: "Sa US$ (humigit-kumulang)",
  included: "Ano ang kasama",
  status: "Status",
  notListed: "Hindi nakalista",
};

export const CAMPS_INCLUDED: Localized<typeof EN.CAMPS_INCLUDED> = {
  eyebrow: "Bawat package",
  title: "Kukumpirmahin bago mag-book.",
  intro: "Ibibigay sa sagot sa bawat inquiry ang petsa, facilitator, provider at final inclusions.",
};

// ---------- /visit/getting-here ----------
export const GETTING_HERE_META: Localized<typeof EN.GETTING_HERE_META> = {
  title: "Paano pumunta",
  description: "Paano makarating sa BaseCamp CamSur sa Pili, Camarines Sur: lumipad papuntang Naga o Legazpi, magpatuloy sa car rental o van transfer, at planuhin ang gastos sa biyahe.",
};

export const GETTING_HERE_HERO: Localized<typeof EN.GETTING_HERE_HERO> = {
  title: "Papuntang Pili.",
  intro: "Lumipad papuntang Naga o Legazpi, tapos magbiyahe sa kalsada papuntang BaseCamp.",
  image: "/images/visit/generated/camps-and-trips-arrival.webp",
  imageAlt: "Mga guest ng training camp na dumarating dala ang kanilang travel bags at sinasalubong ang kanilang coach",
};

export const GETTING_HERE_GLANCE: Localized<typeof EN.GETTING_HERE_GLANCE> = {
  summary: "Dalawang airport.\nSa kalsada papuntang Pili.\nPlanuhin ang gastos sa biyahe.",
};

export const GETTING_HERE_AIRPORTS: Localized<typeof EN.GETTING_HERE_AIRPORTS> = {
  eyebrow: "Mga airport",
  title: "Lumipad papuntang Naga o Legazpi.",
  intro: "Dalawang airport ang malapit sa BaseCamp. Nasa Pili mismo ang Naga Airport; mas maraming araw-araw na flight ang Bicol International Airport, malapit sa Legazpi.",
  driveLabel: "Oras ng biyahe papuntang Pili",
  flightsLabel: "Mga flight",
  items: [
    { title: "Naga Airport (WNP), Pili", body: "Mga 3 km mula sa BaseCamp.", drive: "10–15 minuto sakay ng kotse o tricycle.", flights: "Cebgo (Cebu Pacific) mula Manila; nagbabago ang schedule depende sa season, kaya tingnan muna bago mag-book." },
    { title: "Bicol International Airport (DRP), Daraga, malapit sa Legazpi", body: "Mga 70–77 km mula sa BaseCamp sa kalsada.", drive: "1.5–2 oras sakay ng pribadong kotse; 2–3 oras sakay ng van o bus.", flights: "Mas maraming araw-araw na flight mula Manila at iba pang lungsod." },
  ],
};

export const GETTING_HERE_TRANSFERS: Localized<typeof EN.GETTING_HERE_TRANSFERS> = {
  eyebrow: "Mula sa airport",
  title: "Piliin ang transfer mo.",
  intro: "Kukumpirmahin bago magbukas ang presyo at booking details ng bawat option.",
};

export const TRIP_COST: Localized<typeof EN.TRIP_COST> = {
  eyebrow: "Gastos sa biyahe",
  title: "Magkano ang biyahe.",
  intro: "Ang kaya naming presyuhan ngayon, at ang kukumpirmahin pa.",
  caption: "Checklist ng gastos sa biyahe",
  itemLabel: "Gastos",
  detailLabel: "Saklaw nito",
  priceLabel: "Presyo",
  note: "Sa training, ang pinakamababang published na drop-in o day-pass rate ang nakalagay; sa camps, ang pinakamababang published na camp-package rate. Kukumpirmahin bago magbukas ang iba pang gastos sa biyahe.",
  pricesLink: "Tingnan ang presyo ng drop-in at day pass",
  campsLink: "Tingnan ang mga camp package",
  rows: [
    { id: "flights", title: "Flights papuntang Naga o Legazpi", note: "Depende sa airline at petsa ng biyahe." },
    { id: "transfer", title: "Airport transfer papuntang Pili", note: "Car rental o van transfer." },
    { id: "local", title: "Paglibot sa Pili", note: "Lokal na transportasyon mula sa tinutuluyan mo papuntang BaseCamp." },
    { id: "stay", title: "Tutuluyan", note: "Villa Del Rey, ang aming partner stay, kasama sa all-inclusive na camp package." },
    { id: "meals", title: "Pagkain", note: "Kasama sa all-inclusive na camp package." },
    { id: "training", title: "Training sa BaseCamp", note: "Drop-ins at day passes." },
    { id: "camps", title: "Mga camp package", note: "Training, at may tutuluyan at pagkain sa ilang package." },
  ],
};


export const CAMP_PLANS: Localized<typeof EN.CAMP_PLANS> = {
  eyebrow: "Araw-araw",
  title: "Ganito ang bawat camp.",
  intro: "Panukalang plano para sa sign-off ng may-ari. Kinukumpirma ang oras, mga session at facilitator para sa bawat grupo bago mag-book.",
  proposed: "Panukalang plano",
  camps: [
    {
      id: "day", title: "Day Workshop o Clinic", length: "1 araw",
      days: [
        { title: "Isang Sabado", items: [
          { at: "07:00", text: "Dumating at mag-check in; kape at pagsalubong." },
          { at: "07:30", text: "Warm-up at movement check." },
          { at: "08:00", text: "Station technique: sled push at pull, SkiErg, rowing at wall balls." },
          { at: "10:15", text: "Pagtakbo: pacing at transitions sa outdoor loop." },
          { at: "11:30", text: "Tanghalian." },
          { at: "13:00", text: "Practice race: half simulation nang dalawahan." },
          { at: "14:45", text: "Sauna at ice bath." },
          { at: "15:30", text: "Debrief at training plan na maiuuwi; tapos bago mag-4 PM." },
        ] },
      ],
    },
    {
      id: "weekend", title: "Weekend Camp", length: "2 araw · 1 gabi",
      note: "Ganito rin ang plano ng training-only na option, pero walang kuwarto at pagkain.",
      days: [
        { title: "Araw 1 · Sabado", items: [
          { at: "09:00", text: "Dumating at mag-check in sa Villa Del Rey (all-inclusive)." },
          { at: "10:00", text: "Pagsalubong, warm-up at station technique." },
          { at: "12:30", text: "Tanghalian." },
          { at: "14:00", text: "Strength at engine session." },
          { at: "16:00", text: "Sauna at ice bath." },
          { at: "18:30", text: "Hapunan ng grupo." },
        ] },
        { title: "Araw 2 · Linggo", items: [
          { at: "06:30", text: "Magaan na takbo at mobility sa paligid ng Capitol Complex." },
          { at: "08:00", text: "Almusal." },
          { at: "09:00", text: "Camp race: HYROX-style na simulation na may oras." },
          { at: "11:00", text: "Recovery at mga resulta." },
          { at: "12:30", text: "Tanghalian at pag-alis." },
        ] },
      ],
    },
    {
      id: "immersive", title: "Five-Day Immersive", length: "5 araw",
      days: [
        { title: "Araw 1 · Lunes", items: [
          { at: "14:00", text: "Dumating at mag-check in sa Villa Del Rey; may partner shuttle papuntang BaseCamp." },
          { at: "16:00", text: "Movement session at tour ng training zones." },
          { at: "17:30", text: "Sauna at ice bath." },
          { at: "19:00", text: "Welcome dinner." },
        ] },
        { title: "Araw 2 · Martes", items: [
          { at: "07:00", text: "Station technique: sled, SkiErg at rowing." },
          { at: "15:30", text: "Running economy at pacing sa outdoor loop." },
          { at: "17:00", text: "Recovery." },
        ] },
        { title: "Araw 3 · Miyerkules", items: [
          { at: "07:00", text: "Strength session." },
          { at: "13:00", text: "Hapon sa labas: trail session sa ibabang bahagi ng Bundok Isarog (inaayos ang park permit)." },
        ] },
        { title: "Araw 4 · Huwebes", items: [
          { at: "07:00", text: "Race-pace intervals." },
          { at: "14:00", text: "Libreng hapon: cable wakeboarding sa katabing CamSur Watersports Complex (hiwalay ang bayad), o pahinga." },
          { at: "17:00", text: "Sauna at ice bath." },
        ] },
        { title: "Araw 5 · Biyernes", items: [
          { at: "07:00", text: "Camp race: buong HYROX-style na simulation na may oras." },
          { at: "10:00", text: "Recovery, mga resulta at plano mo pag-uwi." },
          { at: "12:00", text: "Tanghalian at pag-alis." },
        ] },
      ],
    },
  ],
};

export const WEEK_IN_PILI: Localized<typeof EN.WEEK_IN_PILI> = {
  eyebrow: "Isang linggo sa Pili",
  title: "Magkano ang isang linggo.",
  intro: "Isang tao, pitong gabi, mula sa mga presyong publiko na tiningnan noong Disyembre 4, 2026. Nagbabago ang presyo, kaya gabay lang ito.",
  caption: "Gastos ng isang linggo sa Pili para sa isang tao",
  costLabel: "Gastos",
  budgetLabel: "Tipid na linggo",
  comfortLabel: "Komportableng linggo",
  basisLabel: "Paano namin kinuwenta",
  totalLabel: "Kabuuan sa isang linggo",
  notIncluded: "Hindi kasama sa kabuuan: flights, at ang transfer mula Bicol International Airport (mga ₱800–1,200 kada biyahe sa shared van); mula Naga Airport, maikling sakay lang ng tricycle o kotse.",
  campsNote: "Kasama sa camp package ang training mo at, sa all-inclusive na package, ang kuwarto at pagkain.",
  sourcesLabel: "Mga source",
  rows: [
    { id: "stay", title: "Kuwarto sa Pili, 7 gabi", budget: [5250, 13400], comfortable: [26800, 30500], basis: "Tipid na kuwarto mula mga US$13–33 kada gabi at mid-range na hotel na mga US$66–75 kada gabi sa Expedia, Hotels.com, Momondo at Hotels Combined." },
    { id: "meals", title: "Pagkain", budget: [2100, 4200], comfortable: [4900, 8400], basis: "Pagkain sa carinderia mga ₱100–200; ulam at pagkain sa restaurant mga ₱200–500 kada tao sa kalapit na Naga." },
    { id: "local", title: "Paglibot", budget: [200, 350], comfortable: [400, 700], basis: "Dalawa hanggang apat na maikling sakay kada araw: jeepney mula ₱14 (tradisyonal) o ₱17 (modern) sa unang 4 km; tricycle sa Naga mula ₱15." },
    { id: "training", title: "Training sa BaseCamp", budget: [0, 0], comfortable: [0, 0], basis: "Tipid: ang lingguhang open-gym pass. Komportable: day pass na may class araw-araw (5 weekday at isang weekend)." },
  ],
  // Source titles stay in their original language.
  sources: EN_WEEK_IN_PILI.sources,
};
