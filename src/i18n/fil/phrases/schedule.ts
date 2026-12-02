// Draft translations — to be reviewed by a native speaker.
// Filipino t() phrases for the schedule pages/components (same rules as ../phrases.ts). One file per section so
// sections can be localised in parallel without merge conflicts.
// Client Component text (Timetable, BookingRequestForm) is in src/i18n/ui-sections/schedule.ts instead.
export const PHRASES_SCHEDULE: Readonly<Record<string, string>> = {
  // ---------- shared by the schedule pages (CTA band, PHASE_COPY from content/labels.ts) ----------
  "Early members": "Early members",
  "Get early access": "Kunin ang early access",
  "Book a session": "Mag-book ng session",
  "Request early access": "Mag-request ng early access",
  "Request a session": "Mag-request ng session",
  "Request a booking": "Mag-request ng booking",
  "Timetable preview: sessions open at launch and exact times are still to be confirmed.":
    "Preview ng timetable: magbubukas ang mga session sa launch, at kukumpirmahin pa ang eksaktong oras.",
  "Soft opening: invitation-only sessions for early members.": "Soft opening: mga session na pang-imbitado lang, para sa early members.",
  "BaseCamp is live. Request a session below.": "Bukas na ang BaseCamp. Mag-request ng session sa ibaba.",

  // ---------- /schedule ----------
  "Schedule & timetable": "Schedule at timetable",
  "The weekly rhythm at BaseCamp CamSur: morning classes, open gym, private sessions, and evening programming. Preview the timetable and hours by zone, then see events, or request a session.":
    "Ang lingguhang takbo sa BaseCamp CamSur: mga class sa umaga, open gym, private sessions, at panggabing programming. Silipin ang timetable at oras ng bawat zone, tingnan ang mga event, o mag-request ng session.",
  "Train from sunrise to night.": "Mag-train mula madaling-araw hanggang gabi.",
  "Classes, open gym, and recovery from sunrise to night.": "Mga class, open gym, at recovery mula madaling-araw hanggang gabi.",
  "Coach supporting an athlete during a training session": "Coach na umaalalay sa isang atleta habang nagte-training",
  "Sunrise classes.\nOpen gym hours.\nTraining under lights.": "Mga class sa madaling-araw.\nOras ng open gym.\nTraining sa ilalim ng ilaw.",
  "Hours by zone": "Oras ng bawat zone",
  "When each space is open.": "Kailan bukas ang bawat espasyo.",
  "Each zone keeps its own hours.": "May sariling oras ang bawat zone.",
  "Coached classes": "Mga coached class",
  "Class timetable": "Timetable ng mga class",
  "See the timetable": "Tingnan ang timetable",
  "Times confirmed before opening": "Kukumpirmahin ang oras bago magbukas",
  "Sunrise and evening classes": "Mga class sa madaling-araw at gabi",
  "View the timetable": "Tingnan ang timetable",
  "Open gym": "Open gym",
  "Athlete hours": "Oras ng mga atleta",
  "Train solo, staff on hand": "Mag-train nang solo, may staff na nakaantabay",
  "In every membership": "Kasama sa bawat membership",
  "Open-gym passes": "Mga open-gym pass",
  "Recovery & appointments": "Recovery at appointments",
  "By appointment": "Sa appointment",
  "Sauna, ice bath, massage": "Sauna, ice bath, massage",
  "1:1 coaching": "1:1 coaching",
  "Request an appointment": "Mag-request ng appointment",
  "More schedule": "Iba pa sa schedule",
  "Timetable & events.": "Timetable at mga event.",
  "Plan the week and see what is coming up.": "Planuhin ang linggo mo at tingnan ang mga paparating.",
  "Weekly timetable": "Lingguhang timetable",
  "Pick a day and request a place.": "Pumili ng araw at mag-request ng puwesto.",
  "Coach briefing gym members beside a weekly session board and wall clock": "Coach na nagbi-briefing sa mga member sa tabi ng lingguhang session board at wall clock",
  "Competitions & events": "Mga kompetisyon at event",
  "Weekly comps and leaderboards.": "Lingguhang comps at leaderboards.",
  "Athletes racing weighted sleds during a gym competition": "Mga atletang nag-uunahan sa pagtulak ng weighted sled sa isang gym competition",
  "An athlete pushing a weighted sled while her coach watches at BaseCamp CamSur": "Atletang nagtutulak ng weighted sled habang nakabantay ang coach niya sa BaseCamp CamSur",
  "Book at BaseCamp": "Mag-book sa BaseCamp",
  "Choose your next move.": "Piliin ang susunod mong hakbang.",
  "Classes, camps, and recovery use one quick request. Pick where you want to begin.":
    "Iisang mabilis na request lang para sa mga class, camp, at recovery. Pumili kung saan mo gustong magsimula.",
  "Classes & camps": "Mga class at camp",
  "Request a coached class, camp place, or private session.": "Mag-request ng coached class, puwesto sa camp, o private session.",
  "Recovery appointments": "Mga recovery appointment",
  "Request sauna, ice bath, massage, physio, or 1:1 support.": "Mag-request ng sauna, ice bath, massage, physio, o 1:1 na suporta.",

  // ---------- /schedule/timetable ----------
  "The BaseCamp CamSur weekly timetable: sunrise and evening coached classes and Friday Night Lights. Filter by session and request a place.":
    "Ang lingguhang timetable ng BaseCamp CamSur: mga coached class sa madaling-araw at gabi, at Friday Night Lights. I-filter ayon sa session at mag-request ng puwesto.",
  "Find your rhythm.": "Hanapin ang rhythm mo.",
  "Browse the week, filter your session, and request a place in two taps.": "Silipin ang linggo, i-filter ang session mo, at mag-request ng puwesto sa dalawang tap lang.",
  "Pick your day.\nFilter your session.\nRequest your place.": "Pumili ng araw.\nI-filter ang session.\nMag-request ng puwesto.",
  "This week at BaseCamp.": "Ngayong linggo sa BaseCamp.",
  "Sample week: times confirmed before opening.": "Halimbawang linggo: kukumpirmahin ang oras bago magbukas.",
  "Pick a day, filter your session, and reserve in two taps.": "Pumili ng araw, i-filter ang session mo, at mag-reserve sa dalawang tap lang.",
  "Pick a day, filter your session, and request a place in two taps. Exact times are confirmed before opening.":
    "Pumili ng araw, i-filter ang session mo, at mag-request ng puwesto sa dalawang tap lang. Kukumpirmahin ang eksaktong oras bago magbukas.",

  // ---------- /schedule/events (+ components/schedule/EventCards) ----------
  "Planned weekly gym competitions and leaderboards at BaseCamp CamSur, starting when we open.":
    "Nakaplanong lingguhang gym competitions at leaderboards sa BaseCamp CamSur, simula sa pagbubukas namin.",
  "Race the floor. Events start when we open.": "Makipagkarera sa floor. Magsisimula ang mga event pagbukas namin.",
  "Planned weekly competitions and leaderboards. Dates are announced before opening.":
    "Nakaplanong lingguhang kompetisyon at leaderboards. Iaanunsyo ang mga petsa bago magbukas.",
  "Race the floor.\nChase your best.\nEvents start when we open.": "Makipagkarera sa floor.\nHabulin ang best mo.\nMagsisimula pagbukas namin.",
  "Planned formats": "Mga nakaplanong format",
  "Something to chase.": "Laging may hahabulin.",
  "Leaderboards": "Leaderboards",
  "Live leaderboards coming soon": "Malapit na ang live leaderboards",
  "{title}, {cadence}. Request a place": "{title}, {cadence}. Mag-request ng puwesto",
  "Request": "Mag-request",
  "Date to be announced": "Iaanunsyo pa ang petsa",
  "To be announced": "Iaanunsyo pa",
  // Cadence values (content enum, shown as the row's "when")
  "Daily": "Araw-araw",
  "Weekly": "Lingguhan",
  "Regular": "Regular",
  "Monthly": "Buwanan",
  "Quarterly": "Kada tatlong buwan",
  // Availability badges (content/labels.ts AVAILABILITY_LABEL)
  "Available now": "Available na",
  "Phase 2": "Phase 2",
  "Planned": "Nakaplano",

  // ---------- /schedule/book ----------
  "Request a class, recovery, or 1:1 appointment, camp place, or corporate group session at BaseCamp CamSur. Our team confirms every request by email or phone.":
    "Mag-request ng class, recovery o 1:1 appointment, puwesto sa camp, o corporate group session sa BaseCamp CamSur. Kinukumpirma ng aming team ang bawat request sa email o telepono.",
  // bookingNote() in src/data/programs-static.ts (functions are not overlaid by getData, so translated by phrase)
  "Requests are confirmed by our team by email or phone. Memberships, passes and camps can already be paid online from the price guide.":
    "Kinukumpirma ng aming team ang mga request sa email o telepono. Puwede nang bayaran online ang memberships, passes at camps mula sa price guide.",
  "Requests are confirmed by our team by email or phone. Online payment and instant confirmation are coming soon.":
    "Kinukumpirma ng aming team ang mga request sa email o telepono. Malapit na ang online payment at instant confirmation.",
  // Booking-rules line under the timetable and the booking flow ("Booking rules" itself is in phrases/visit-about.ts)
  "Booking, cancellation and waitlist terms:": "Mga tuntunin sa booking, pagkansela at waitlist:",
};
