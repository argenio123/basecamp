// Evergreen hybrid-race travel guides. Event dates, venues, prices and organiser requirements change, so these
// pages deliberately explain what athletes should verify instead of copying temporary event details. BaseCamp is
// not presented as an organiser, sponsor, ticket seller or official training club for any event.

export type GuideCard = {
  id: string;
  title: string;
  body: string;
  href: string;
  link: string;
  tag?: string;
};

export type GuideSection = {
  eyebrow: string;
  title: string;
  intro?: string;
};

export type HybridRaceGuide = {
  slug: "manila" | "singapore" | "jakarta";
  href: string;
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; intro: string; image: string; imageAlt: string; imagePosition?: string };
  glance: { summary: string };
  notice: GuideSection & { rows: { label: string; value: string }[] };
  priorities: GuideSection & { items: { title: string; body: string }[] };
  checklist: GuideSection & { items: string[] };
  verify: GuideSection & { rows: { label: string; value: string }[] };
  training: GuideSection & { items: string[] };
  cta: { eyebrow: string; title: string; body: string; label: string; href: string };
};

export const GUIDES_HUB = {
  href: "/visit/guides",
  meta: {
    title: "Hybrid-race travel guides",
    description: "Independent hybrid-race preparation guides for Manila, Singapore and Jakarta: training priorities, race-week packing and the event details to confirm with the organiser.",
  },
  hero: {
    eyebrow: "Independent preparation guides",
    title: "Prepare for the race. Verify the details.",
    intro: "Evergreen training and travel checklists for hybrid-race trips to Manila, Singapore and Jakarta.",
    image: "/images/programs/generated/endurance.webp",
    imageAlt: "Athlete running during a hybrid training session",
    imagePosition: "center 48%",
  },
  glance: { summary: "Three cities.\nOne preparation framework.\nOfficial details checked first." },
  citySection: {
    eyebrow: "Hybrid-race travel",
    title: "Choose a city.",
    intro: "The training framework stays consistent; the official event source supplies the current facts.",
  },
  guides: [
    {
      id: "manila",
      title: "Manila",
      body: "Prepare for a warm, humid race day and leave room for city travel between your hotel, packet collection and the venue.",
      href: "/visit/guides/manila",
      link: "Read the Manila guide",
      tag: "Philippines",
    },
    {
      id: "singapore",
      title: "Singapore",
      body: "Build a heat-aware plan, keep travel documents current and verify the event venue before choosing where to stay.",
      href: "/visit/guides/singapore",
      link: "Read the Singapore guide",
      tag: "Singapore",
    },
    {
      id: "jakarta",
      title: "Jakarta",
      body: "Plan for warm conditions, protect extra time for city traffic and check current entry requirements with official sources.",
      href: "/visit/guides/jakarta",
      link: "Read the Jakarta guide",
      tag: "Indonesia",
    },
  ] satisfies GuideCard[],
  approach: {
    eyebrow: "How to use these guides",
    title: "Keep the plan. Refresh the facts.",
    intro: "Training principles can stay useful. Event operations cannot be assumed.",
    items: [
      "Open the organiser's official event page before you book travel.",
      "Recheck the date, venue, start wave and packet-collection instructions during race week.",
      "Use current government sources for passport, visa and entry requirements.",
      "Keep familiar shoes, clothing, food and hydration choices for race day.",
      "Seek qualified medical advice for an injury, illness or condition that may affect participation.",
      "Treat every BaseCamp guide as preparation help, not as an event rulebook.",
    ],
  },
  independence: {
    eyebrow: "Clear boundaries",
    title: "Independent, not official.",
    rows: [
      { label: "Publisher", value: "Independent athlete-preparation notes from BaseCamp CamSur." },
      { label: "Event role", value: "BaseCamp is not presented as an organiser, sponsor or ticket seller for these events." },
      { label: "Affiliation", value: "No official training-club or event affiliation is claimed." },
      { label: "Dates and prices", value: "No event date, venue, start time, entry fee or travel price is assumed." },
      { label: "Source of truth", value: "The current organiser page, athlete guide and official government advice always take priority." },
    ],
  },
  cta: {
    eyebrow: "Build the engine",
    title: "Prepare in CamSur.",
    body: "Use coached training, station practice and recovery to prepare for your own goal. Event entry and travel stay separate.",
    label: "Explore classes",
    href: "/classes",
  },
};

export const HYBRID_RACE_GUIDES: Record<HybridRaceGuide["slug"], HybridRaceGuide> = {
  manila: {
    slug: "manila",
    href: "/visit/guides/manila",
    meta: {
      title: "Manila hybrid-race preparation guide",
      description: "An independent, date-free guide to preparing for a hybrid race in Manila: training priorities, race-week packing, city travel and the organiser details to verify.",
    },
    hero: {
      eyebrow: "Hybrid-race guide · Manila",
      title: "Race ready for Manila.",
      intro: "Train for running under fatigue, plan for warm and humid conditions, and confirm every event detail with the organiser.",
      image: "/images/programs/generated/functional-training.webp",
      imageAlt: "Athlete driving a weighted sled during a hybrid training session",
      imagePosition: "center 44%",
    },
    glance: { summary: "Train the transitions.\nRespect the heat.\nLeave room for city travel." },
    notice: {
      eyebrow: "Before you book",
      title: "Start with official information.",
      intro: "This guide does not assume a date, venue or race series.",
      rows: [
        { label: "Guide status", value: "Independent preparation advice from BaseCamp CamSur." },
        { label: "Event details", value: "Use the organiser's current page and athlete guide for the date, venue, divisions, rules and start wave." },
        { label: "Affiliation", value: "BaseCamp does not claim to organise, sponsor or officially represent the event." },
      ],
    },
    priorities: {
      eyebrow: "Four priorities",
      title: "What to prepare.",
      intro: "Build a plan that still works when the event details change.",
      items: [
        { title: "Run after stations", body: "Practise controlled running immediately after carries, sled work, lunges and machine efforts, when your legs and breathing are already under load." },
        { title: "Heat-aware pacing", body: "Warm, humid conditions can change perceived effort. Practise a patient opening pace and make your hydration plan familiar before race week." },
        { title: "A travel buffer", body: "Choose accommodation only after the organiser confirms the venue. Leave extra time between the airport, hotel, packet collection and race site." },
        { title: "A quiet final day", body: "Keep the last day simple: easy movement, normal meals, familiar kit and enough time to organise documents and transport." },
      ],
    },
    checklist: {
      eyebrow: "Race week",
      title: "Pack what you have tested.",
      intro: "Avoid turning race week into a first attempt.",
      items: [
        "Registration confirmation and the identification required by the organiser",
        "The organiser's latest athlete guide, venue map and packet-collection instructions",
        "Familiar training shoes, spare socks and clothing suited to warm conditions",
        "Only food, drink and equipment you have already used in training",
        "A separate bag plan if the venue limits baggage or storage",
        "A contact and transport plan for getting back to your accommodation after the finish",
      ],
    },
    verify: {
      eyebrow: "Official check",
      title: "Confirm these before travel.",
      intro: "Operational details can change. Save the current version, not a screenshot from an old event.",
      rows: [
        { label: "Event identity", value: "The organiser's official site, registration portal and contact channel." },
        { label: "Date and place", value: "Current event date, venue address, start wave and arrival deadline." },
        { label: "Race format", value: "Division, station standards, penalties, team rules and required equipment." },
        { label: "Packet collection", value: "Opening hours, identification, waivers and whether collection by another person is allowed." },
        { label: "Changes", value: "Transfer, cancellation and refund rules, plus the organiser's weather and safety process." },
      ],
    },
    training: {
      eyebrow: "At BaseCamp",
      title: "Train for your goal, independently.",
      intro: "Preparation is useful without implying an event partnership.",
      items: [
        "Practise efficient station technique before adding race pace.",
        "Link station work to repeat runs so transitions become routine.",
        "Include some sessions in warm conditions, without turning every workout into a heat test.",
        "Rehearse the shoes, socks, food and drink you plan to use.",
        "Reduce load when pain, illness or unusual symptoms appear and seek qualified advice when needed.",
        "Use the organiser's rulebook for event standards; use BaseCamp for general preparation.",
      ],
    },
    cta: {
      eyebrow: "Prepare in CamSur",
      title: "Build a race-ready block.",
      body: "Tell us your goal and travel window. We can discuss a general training or camp request without representing the event.",
      label: "Explore camps and trips",
      href: "/visit/camps",
    },
  },
  singapore: {
    slug: "singapore",
    href: "/visit/guides/singapore",
    meta: {
      title: "Singapore hybrid-race preparation guide",
      description: "An independent, date-free guide to preparing for a hybrid race in Singapore: heat-aware training, travel documents, race-week packing and organiser details to verify.",
    },
    hero: {
      eyebrow: "Hybrid-race guide · Singapore",
      title: "Race ready for Singapore.",
      intro: "Prepare for a warm, humid city, keep entry documents current, and choose accommodation only after the venue is official.",
      image: "/images/programs/generated/endurance.webp",
      imageAlt: "Athlete running during a coached endurance session",
      imagePosition: "center 48%",
    },
    glance: { summary: "Control the effort.\nCheck your documents.\nLet the venue shape the trip." },
    notice: {
      eyebrow: "Before you book",
      title: "Separate preparation from event facts.",
      intro: "This guide stays useful by leaving changing details to official sources.",
      rows: [
        { label: "Guide status", value: "Independent preparation advice from BaseCamp CamSur." },
        { label: "Event details", value: "Use the organiser's current page and athlete guide for the date, venue, divisions, rules and start wave." },
        { label: "Affiliation", value: "BaseCamp does not claim to organise, sponsor or officially represent the event." },
      ],
    },
    priorities: {
      eyebrow: "Four priorities",
      title: "What to prepare.",
      intro: "A stable plan for a trip whose event details may still move.",
      items: [
        { title: "Repeatable pacing", body: "Practise leaving each station able to run with control. The goal is consistent work, not winning the first few minutes of training." },
        { title: "Warm-weather habits", body: "Use familiar hydration, clothing and pacing choices in warm, humid training before the trip. Do not test a new strategy on race day." },
        { title: "Document checks", body: "Confirm passport validity and current entry requirements through official Singapore and home-country government sources." },
        { title: "Venue-first planning", body: "Wait for the organiser's confirmed address before choosing a hotel or mapping public transport and walking routes." },
      ],
    },
    checklist: {
      eyebrow: "Race week",
      title: "Keep the trip simple.",
      intro: "Remove decisions from race morning wherever you can.",
      items: [
        "Passport, entry documents and registration confirmation stored securely",
        "The latest organiser email, athlete guide, venue map and start-wave instruction",
        "Familiar shoes, spare socks and light training clothing",
        "A tested food and hydration plan that follows venue rules",
        "A transport route plus a backup that does not depend on an old venue listing",
        "Travel insurance details and an emergency contact accessible offline",
      ],
    },
    verify: {
      eyebrow: "Official check",
      title: "Confirm these before travel.",
      intro: "Rules and logistics belong to the organiser and relevant authorities.",
      rows: [
        { label: "Entry requirements", value: "Current passport, visa or arrival requirements from official government sources." },
        { label: "Date and place", value: "Current event date, venue address, start wave and athlete check-in time." },
        { label: "Race format", value: "Division, station standards, penalties, team rules and required equipment." },
        { label: "Venue access", value: "Public transport, walking entry, baggage limits and spectator rules published for the event." },
        { label: "Changes", value: "Transfer, cancellation and refund rules, plus the organiser's weather and safety process." },
      ],
    },
    training: {
      eyebrow: "At BaseCamp",
      title: "Make the work repeatable.",
      intro: "Build general race readiness without implying an event partnership.",
      items: [
        "Practise clean movement standards at a pace you can repeat.",
        "Alternate running and stations instead of training each skill only in isolation.",
        "Use some warm-condition sessions to test clothing, fluids and perceived effort.",
        "Keep recovery and sleep routines simple enough to repeat while travelling.",
        "Seek qualified advice for an injury, illness or condition that may affect participation.",
        "Check the organiser's latest rulebook before the final event-specific rehearsal.",
      ],
    },
    cta: {
      eyebrow: "Prepare in CamSur",
      title: "Build a race-ready block.",
      body: "Tell us your goal and travel window. We can discuss a general training or camp request without representing the event.",
      label: "Explore camps and trips",
      href: "/visit/camps",
    },
  },
  jakarta: {
    slug: "jakarta",
    href: "/visit/guides/jakarta",
    meta: {
      title: "Jakarta hybrid-race preparation guide",
      description: "An independent, date-free guide to preparing for a hybrid race in Jakarta: warm-weather training, city travel buffers, race-week packing and organiser details to verify.",
    },
    hero: {
      eyebrow: "Hybrid-race guide · Jakarta",
      title: "Race ready for Jakarta.",
      intro: "Prepare for warm, humid conditions, protect time for city traffic, and confirm current travel and event requirements before departure.",
      image: "/images/programs/generated/strength-conditioning.webp",
      imageAlt: "Athlete lifting during a strength and conditioning session",
      imagePosition: "center 44%",
    },
    glance: { summary: "Stay patient early.\nProtect the travel buffer.\nVerify every event detail." },
    notice: {
      eyebrow: "Before you book",
      title: "Use current official sources.",
      intro: "This guide does not assume an event date, venue or entry rule.",
      rows: [
        { label: "Guide status", value: "Independent preparation advice from BaseCamp CamSur." },
        { label: "Event details", value: "Use the organiser's current page and athlete guide for the date, venue, divisions, rules and start wave." },
        { label: "Affiliation", value: "BaseCamp does not claim to organise, sponsor or officially represent the event." },
      ],
    },
    priorities: {
      eyebrow: "Four priorities",
      title: "What to prepare.",
      intro: "Keep the training specific and the logistics flexible.",
      items: [
        { title: "Controlled transitions", body: "Practise settling into a run after demanding stations instead of sprinting out of every transition." },
        { title: "Warm-weather pacing", body: "Use training to learn how humidity changes your effort, clothing and hydration needs. Keep the opening part of the race controlled." },
        { title: "Traffic margin", body: "Map the confirmed venue from your hotel and leave extra time for city traffic, packet collection and race-day access." },
        { title: "Current travel advice", body: "Check passport, visa, arrival and local advisory information through official Indonesian and home-country sources." },
      ],
    },
    checklist: {
      eyebrow: "Race week",
      title: "Prepare for the whole journey.",
      intro: "The race begins after the travel plan has worked.",
      items: [
        "Passport, required entry documents and registration confirmation",
        "The latest organiser athlete guide, venue map and packet-collection instructions",
        "Familiar shoes, spare socks and clothing suited to warm conditions",
        "Only food, drink and equipment already tested in training",
        "A race-day transport plan with extra time and a backup meeting point",
        "Official local weather, transport and health advisories checked close to departure",
      ],
    },
    verify: {
      eyebrow: "Official check",
      title: "Confirm these before travel.",
      intro: "Do not rely on an old listing, social post or copied event page.",
      rows: [
        { label: "Entry requirements", value: "Current passport, visa or arrival requirements from official government sources." },
        { label: "Date and place", value: "Current event date, venue address, start wave and athlete check-in time." },
        { label: "Race format", value: "Division, station standards, penalties, team rules and required equipment." },
        { label: "Venue access", value: "Drop-off points, parking or public transport, baggage limits and spectator rules." },
        { label: "Changes", value: "Transfer, cancellation and refund rules, plus the organiser's weather and safety process." },
      ],
    },
    training: {
      eyebrow: "At BaseCamp",
      title: "Prepare without guessing the event.",
      intro: "General preparation comes first; the current rulebook supplies the final details.",
      items: [
        "Build station technique before chasing faster repetitions.",
        "Practise running at a controlled effort immediately after strength work.",
        "Test warm-condition clothing, fluids and pacing during training, not on race day.",
        "Use a rehearsal to check transitions and kit, then recover before travel.",
        "Seek qualified advice for an injury, illness or condition that may affect participation.",
        "Use official event standards for the final specific session.",
      ],
    },
    cta: {
      eyebrow: "Prepare in CamSur",
      title: "Build a race-ready block.",
      body: "Tell us your goal and travel window. We can discuss a general training or camp request without representing the event.",
      label: "Explore camps and trips",
      href: "/visit/camps",
    },
  },
};
