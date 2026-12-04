// Draft translations — to be reviewed by a native speaker.
// Race pages (/schedule/events/<slug>) and their sign-up form, in every locale (4 Dec 2026). Client-safe.
// Facts (dates, times, prices, places) are in src/data/proposed.ts PROPOSED_RACES; race titles and descriptions come
// from the site content (schedule.events). The dictionary languages come from src/i18n/locales/<locale>/ui.json.
import type { Locale } from "../config";
import { withDictLocales } from "../dicts";

type RaceCopy = { format: string; level: string; includes: string[] };

const en = {
  page: {
    eyebrow: "Race",
    proposed: "Proposed",
    proposedNote: "Every date, time, price and place on this page is proposed for the owner's sign-off.",
    factsTitle: "Race details",
    dateLabel: "Date",
    timeLabel: "Time",
    entry: "Entry",
    level: "Level",
    places: "Places",
    format: "Format",
    members: "Members",
    nonMembers: "Non-members",
    free: "Free",
    dayPass: "{price} weekend day pass",
    nextDates: "Next dates",
    repeat: { once: "One race only", "first-sunday": "First Sunday of every month", "last-saturday": "Last Saturday of every month" },
    placesHeats: "{n} places in {heats} heats of {size}",
    placesSolo: "{n} places",
    placesTeams: "{teams} teams of {min} to {max} ({n} athletes)",
    includedTitle: "What's included",
    signupEyebrow: "Race sign-up",
    signupTitle: "Save your place.",
    signupLead: "Sign up now and we confirm your place by email before race day. Nothing to pay online.",
    allEvents: "All events",
    seeRace: "Race details and sign-up",
    otherRaces: "Other races",
  },
  form: {
    whichDate: "Which date?",
    membership: "Are you a member?",
    member: "Yes, I'm a member (free entry)",
    notMember: "Not yet: I'll pay the day pass",
    teamName: "Team name",
    teamSize: "Team size",
    athletes: "{n} athletes",
    firstName: "First name*",
    lastName: "Surname",
    emailLabel: "Email*",
    phone: "Phone",
    notes: "Anything we should know?",
    optional: "Optional",
    notesPlaceholder: "Experience, injuries, the heat you'd like…",
    consent: "I'm 18+ and agree to be contacted by BaseCamp CamSur about this race.",
    submit: "Sign up for this race",
    sending: "Sending…",
    doneTitle: "You're on the list.",
    doneBody: "We'll email you to confirm your place before race day.",
    doneAgain: "Sign up someone else",
  },
  races: {
    "opening-race": {
      format: "Solo · 8 × 1 km runs and 8 stations",
      level: "All levels, ages 16+: scaled weights for first-timers, standard weights for racers.",
      includes: ["Timing and your result the same day", "A place on the opening leaderboard", "A sauna and ice-bath session after your heat", "Water and fruit at the finish"],
    },
    "monthly-time-trial": {
      format: "Solo · a timed benchmark of 4 × 1 km runs and 4 stations",
      level: "All levels, ages 16+: the same course every month, so you race your last time.",
      includes: ["Timing and your result the same day", "Your monthly trend on the time-trial leaderboard", "A group warm-up before the start"],
    },
    "night-games": {
      format: "Teams of 2 to 4 · relays under lights",
      level: "All levels, ages 16+: each team picks standard or scaled weights.",
      includes: ["Timing and a team leaderboard", "Free entry for spectators", "A social hour after the last relay"],
    },
  } as Record<string, RaceCopy>,
};

export type RaceUi = typeof en;

const fil: RaceUi = {
  page: {
    eyebrow: "Karera",
    proposed: "Panukala",
    proposedNote: "Panukala ang bawat petsa, oras, presyo at slot sa page na ito, para sa sign-off ng may-ari.",
    factsTitle: "Detalye ng karera",
    dateLabel: "Petsa",
    timeLabel: "Oras",
    entry: "Bayad",
    level: "Level",
    places: "Slots",
    format: "Format",
    members: "Mga member",
    nonMembers: "Hindi member",
    free: "Libre",
    dayPass: "{price} weekend day pass",
    nextDates: "Mga susunod na petsa",
    repeat: { once: "Isang karera lang", "first-sunday": "Unang Linggo ng bawat buwan", "last-saturday": "Huling Sabado ng bawat buwan" },
    placesHeats: "{n} slot sa {heats} heat na tig-{size}",
    placesSolo: "{n} slot",
    placesTeams: "{teams} team na tig-{min} hanggang {max} ({n} atleta)",
    includedTitle: "Kasama na",
    signupEyebrow: "Sign-up sa karera",
    signupTitle: "I-reserve ang slot mo.",
    signupLead: "Mag-sign up ngayon at kukumpirmahin namin ang slot mo sa email bago ang karera. Walang babayaran online.",
    allEvents: "Lahat ng event",
    seeRace: "Detalye ng karera at sign-up",
    otherRaces: "Iba pang karera",
  },
  form: {
    whichDate: "Aling petsa?",
    membership: "Member ka ba?",
    member: "Oo, member ako (libre)",
    notMember: "Hindi pa: magbabayad ako ng day pass",
    teamName: "Pangalan ng team",
    teamSize: "Laki ng team",
    athletes: "{n} atleta",
    firstName: "Pangalan*",
    lastName: "Apelyido",
    emailLabel: "Email*",
    phone: "Telepono",
    notes: "May dapat ba kaming malaman?",
    optional: "Opsyonal",
    notesPlaceholder: "Karanasan, injury, gustong heat…",
    consent: "18+ na ako at pumapayag akong kontakin ng BaseCamp CamSur tungkol sa karerang ito.",
    submit: "Mag-sign up sa karerang ito",
    sending: "Ipinapadala…",
    doneTitle: "Nasa listahan ka na.",
    doneBody: "Mag-e-email kami para kumpirmahin ang slot mo bago ang karera.",
    doneAgain: "Mag-sign up ng iba",
  },
  races: {
    "opening-race": {
      format: "Solo · 8 × 1 km na takbo at 8 station",
      level: "Lahat ng level, edad 16+: magaan na timbang para sa first-timer, standard na timbang para sa mga racer.",
      includes: ["Timing at resulta mo sa parehong araw", "Puwesto sa opening leaderboard", "Sauna at ice bath pagkatapos ng heat mo", "Tubig at prutas sa finish"],
    },
    "monthly-time-trial": {
      format: "Solo · timed na benchmark na 4 × 1 km na takbo at 4 na station",
      level: "Lahat ng level, edad 16+: parehong course bawat buwan, kaya ang huling oras mo ang kalaban mo.",
      includes: ["Timing at resulta mo sa parehong araw", "Ang buwanang trend mo sa time-trial leaderboard", "Group warm-up bago magsimula"],
    },
    "night-games": {
      format: "Team na 2 hanggang 4 · relay sa ilalim ng ilaw",
      level: "Lahat ng level, edad 16+: pipili ang bawat team ng standard o magaan na timbang.",
      includes: ["Timing at team leaderboard", "Libreng pasok para sa manonood", "Social hour pagkatapos ng huling relay"],
    },
  },
};

/** Race page and sign-up strings for every locale. */
export const RACE_UI: Record<Locale, RaceUi> = withDictLocales({ en, fil });
