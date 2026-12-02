// Draft translations — to be reviewed by a native speaker.
// Filipino t() phrases for the membership pages/components (same rules as ../phrases.ts). One file per section so
// sections can be localised in parallel without merge conflicts. Figures (prices, percents, the founding cap) are
// never written here: they arrive through {placeholders} from the pricing content, so both languages show the same
// numbers. Kept in English on purpose (GLOSSARY.md): membership, founding member, early member, day pass, tier names.
export const PHRASES_MEMBERSHIP: Readonly<Record<string, string>> = {
  // ---------- shared membership components (components/membership/*) ----------
  "Published rate": "Published na rate",
  "/month": "/buwan",
  "{tier} tier": "{tier} tier",
  "Standard Php {amount}": "Standard: Php {amount}",
  "Save Php {amount}/month": "Tipid na Php {amount}/buwan",
  "about {percent}": "humigit-kumulang {percent}",
  "What you gain": "Ang makukuha mo",
  "Early membership": "Early membership",
  "Early membership · Limited": "Early membership · Limitado",
  "See membership plans": "Tingnan ang mga membership plan",
  "Become an early member": "Maging early member",
  "Offer ends {date}": "Hanggang {date} lang ang offer",
  "On request": "Sa request",
  "From {amount}": "Mula {amount}",

  // LaunchPromos
  "Launch promotions": "Launch promos",
  "Launch rates.": "Mga launch rate.",
  "Launch offers for the community. Every price is reviewed after the first 90 days.":
    "Mga launch offer para sa komunidad. Rerepasuhin ang bawat presyo pagkatapos ng unang 90 araw.",
  "Founding offer": "Founding offer",
  "{tier} membership": "{tier} membership",
  "Standard": "Standard",
  "Founding rate": "Founding rate",
  "{percent} off the standard monthly rate for your first six months{cap}.":
    "{percent} off sa standard na buwanang rate sa unang anim na buwan mo{cap}.",
  ", for the first {cap} founding members": ", para sa unang {cap} na founding member",
  "Purchase": "Bumili",
  "Visitors": "Mga bisita",
  "Day pass": "Day pass",
  "Weekend": "Weekend",
  "Standard day pass compared with the weekend rate.": "Standard day pass kumpara sa weekend rate.",
  "Full gym access for the day": "Buong gym access sa buong araw",
  "One coached class included": "May kasamang isang coached class",
  "Built for hotel guests and day travelers": "Swak sa mga hotel guest at day traveler",
  "Weekend rate covers Saturdays, Sundays, and long weekends": "Sakop ng weekend rate ang Sabado, Linggo, at mga long weekend",
  "Camps": "Camps",
  "Early booking": "Early booking",
  "Book ahead": "Mag-book nang maaga",
  "60+ days": "60+ araw",
  "Discount": "Discount",
  "For camps booked at least 60 days in advance.": "Para sa mga camp na na-book nang hindi bababa sa 60 araw bago ito.",
  "{discount} off camp packages": "{discount} off sa mga camp package",
  "Day clinics, weekend camps, and five-day immersives": "Day clinics, weekend camps, at five-day immersives",
  "Lock in your dates early": "I-lock nang maaga ang mga petsa mo",
  "Inquiry first: the team confirms dates and package availability": "Inquiry muna: kukumpirmahin ng team ang petsa at availability ng package",
  "Book a camp": "Mag-book ng camp",
  "Benefits": "Mga benepisyo",

  // FromPrices (price guide board)
  "Choose": "Pumili",
  "Send a request": "Magpadala ng request",
  "Buy standard": "Bilhin ang standard",
  "Buy weekend": "Bilhin ang weekend",
  "Choose what to book": "Piliin ang ibu-book",
  "Coming soon": "Malapit na",
  "Close": "Isara",
  "Train": "Train",
  "Recover": "Recover",
  "Camps & teams": "Camps at teams",
  "Locals & travelers": "Mga lokal at biyahero",
  "Locals": "Mga lokal",
  "Travelers": "Mga biyahero",

  // ---------- /membership/founding ----------
  "Founding Members": "Founding Members",
  "{percent} off for your first six months": "{percent} off sa unang anim na buwan mo",
  "a founding rate for your first six months": "founding rate sa unang anim na buwan mo",
  "Become one of BaseCamp CamSur's first 100 founding members: {offer}, priority access to camps and events, and an exclusive launch event.":
    "Maging isa sa unang 100 founding member ng BaseCamp CamSur: {offer}, priority access sa mga camp at event, at isang eksklusibong launch event.",
  "Be one of the first.": "Maging isa sa mga nauna.",
  "Join before opening for the six-month founding offer, priority access and a place at the launch event.":
    "Sumali bago kami magbukas para sa anim-na-buwang founding offer, priority access, at puwesto sa launch event.",
  "Founding gym members gathering together after their first workout": "Mga founding member ng gym na nagtitipon pagkatapos ng kanilang unang workout",
  "Six-month founding offer.\nPriority access.\nA seat at launch.": "Anim-na-buwang founding offer.\nPriority access.\nPuwesto sa launch.",
  "Founding members": "Founding members",
  "Founding spots are full.": "Puno na ang founding spots.",
  "All founding spots have been taken. Our standard memberships are open.":
    "Nakuha na ang lahat ng founding spot. Bukas pa rin ang aming standard memberships.",
  "Claim your founding spot.": "Kunin na ang founding spot mo.",

  // ---------- /membership/launch-promotions ----------
  "Launch Promotions": "Launch Promos",
  "{tier} membership {standard} vs {founding} founding rate ({percent} off)":
    "{tier} membership {standard} kumpara sa {founding} na founding rate ({percent} off)",
  "day pass {standard} standard vs {weekend} weekend": "day pass {standard} standard kumpara sa {weekend} tuwing weekend",
  "{discount} off camps booked 60+ days ahead": "{discount} off sa mga camp na na-book 60+ araw bago nito",
  "BaseCamp CamSur launch promotions: {offers}.": "Mga launch promo ng BaseCamp CamSur: {offers}.",
  "Launch offers for the community, reviewed after the first 90 days.":
    "Mga launch offer para sa komunidad, rerepasuhin pagkatapos ng unang 90 araw.",
  "BaseCamp CamSur members cheering on an athlete during a launch-day sled workout inside the glass-fronted training hall":
    "Mga member ng BaseCamp CamSur na nagchi-cheer sa isang atleta habang nagse-sled workout sa launch day, sa loob ng training hall na may salaming harapan",
  "Founding rates.\nWeekend passes.\nEarly-bird camps.": "Founding rates.\nWeekend passes.\nEarly-bird na camps.",
  "Lock in a launch rate.": "I-lock ang launch rate mo.",
  "Register interest": "Mag-register ng interes",

  // ---------- /membership/price-guide ----------
  "Passes, Recovery & More": "Passes, Recovery at Iba Pa",
  "Every BaseCamp CamSur price beyond the monthly tiers: class packs, day passes, open gym, yoga, recovery, camps, and corporate bookings, with starting prices in PHP.":
    "Lahat ng presyo sa BaseCamp CamSur bukod sa buwanang tiers: class packs, day passes, open gym, yoga, recovery, camps, at corporate bookings, kasama ang panimulang presyo sa PHP.",
  "Passes, recovery, and more.": "Passes, recovery, at iba pa.",
  "Starting prices for everything beyond the monthly tiers, in one place.":
    "Panimulang presyo ng lahat bukod sa buwanang tiers, sa iisang lugar.",
  "Gym reception staff helping a visitor beside accreditation displays": "Staff sa reception ng gym na tumutulong sa isang bisita sa tabi ng mga accreditation display",
  "Packs and day passes.\nYoga and recovery.\nCamps and teams.": "Packs at day passes.\nYoga at recovery.\nCamps at teams.",
  "Passes, recovery and more.": "Passes, recovery at iba pa.",
  "Every price beyond the monthly tiers in one place: class packs, day passes and open gym, yoga, recovery, camps, and team bookings, each with its full details.":
    "Lahat ng presyo bukod sa buwanang tiers sa iisang lugar: class packs, day passes at open gym, yoga, recovery, camps, at team bookings, bawat isa kumpleto ang detalye.",
  // StayPicker ("How long are you training with us?")
  "Price per day": "Presyo bawat araw",
  "How long are you training with us?": "Gaano katagal ka magte-training sa amin?",
  "Pick the length of your stay to compare the passes and memberships that cover it, with each price worked out per day.":
    "Piliin kung gaano katagal ka rito para maikumpara ang mga pass at membership na sakop nito, kasama ang presyo bawat araw.",
  "Length of stay": "Tagal ng pananatili",
  "A day": "Isang araw",
  "A week": "Isang linggo",
  "A month": "Isang buwan",
  "{amount} a day": "{amount} bawat araw",
  "about {amount} a day": "humigit-kumulang {amount} bawat araw",
  "Purchase {name}": "Bumili ng {name}",
  "Per-day figures divide the listed price by the days it covers (a month counts as 30 days), rounded to the nearest peso. Published rates are shown in PHP and will be reviewed after the first 90 days.":
    "Hinati ang nakalistang presyo sa bilang ng araw na sakop nito (30 araw ang isang buwan) at ni-round sa pinakamalapit na piso. Nasa PHP ang mga published rate at rerepasuhin pagkatapos ng unang 90 araw.",
  // "Price guide", "Need help choosing?" and "Talk to us" are shared with /contact and /membership (../phrases.ts).
  // ---------- /membership/policies ----------
  "Booking rules & policies": "Booking rules at policies",
  "BaseCamp CamSur booking rules: the 14-day booking window, 15-minute checkout hold, 12-hour cancellation cutoff, waitlist process and pass validity.":
    "Booking rules ng BaseCamp CamSur: 14-araw na booking window, 15-minutong checkout hold, 12-oras na cancellation cutoff, waitlist process at validity ng pass.",
  "Booking rules.": "Booking rules.",
  "The exact windows used online, how waitlists work, and which terms are still open before launch.":
    "Ang eksaktong online windows, paano gumagana ang waitlist, at aling terms ang bukas pa bago ang launch.",
  "14 days to book.\n12 hours to cancel.\n15 minutes to pay.": "14 araw para mag-book.\n12 oras para magkansela.\n15 minuto para magbayad.",
  "Questions?": "May tanong?",
  "Ask before you join.": "Magtanong bago sumali.",
  "Live booking rules": "Live booking rules",
  "The numbers the website enforces.": "Ang mga numerong ipinapatupad ng website.",
  "Book an eligible class up to {days} days ahead, including today. Sessions that are not open for instant booking use the request form.":
    "Mag-book ng eligible class hanggang {days} araw bago nito, kasama ang araw na ito. Request form ang ginagamit ng sessions na hindi bukas para sa instant booking.",
  "Checkout hold": "Checkout hold",
  "An unpaid place is held for {minutes} minutes while you complete checkout. If the hold expires, the place returns to the class.":
    "Hahawakan ang hindi pa bayad na puwesto nang {minutes} minuto habang tinatapos mo ang checkout. Kapag nag-expire ang hold, babalik ang puwesto sa class.",
  "Free cancellation": "Libreng pagkansela",
  "Cancel an eligible class from your account until {hours} hours before it starts. For an online-paid class, the team handles the refund to the original payment method; provider processing times vary.":
    "Magkansela ng eligible class mula sa account mo hanggang {hours} oras bago magsimula. Para sa class na binayaran online, aasikasuhin ng team ang refund sa orihinal na payment method; nag-iiba ang processing time ng provider.",
  "Inside the {hours}-hour cutoff, self-service cancellation closes. Contact the team if an emergency prevents you from attending; a refund or returned credit is not automatic.":
    "Sa loob ng {hours}-oras na cutoff, sarado na ang self-service cancellation. Kontakin ang team kung may emergency na pumigil sa pagdalo; hindi awtomatiko ang refund o ibinalik na credit.",
  "When a class is full, submit a waitlist request. The team contacts you if a place opens; you are not booked until they confirm it.":
    "Kapag puno ang class, magpadala ng waitlist request. Kokontakin ka ng team kapag may puwesto; hindi ka pa booked hanggang makumpirma nila ito.",
  "Booking requests": "Mga booking request",
  "A request for a class, appointment, camp or group visit is not a reservation. It becomes a booking only when the team confirms it by email or phone.":
    "Ang request para sa class, appointment, camp o group visit ay hindi pa reservation. Magiging booking lang ito kapag kinumpirma ng team sa email o telepono.",
  "Online minimum age": "Minimum na edad online",
  "You must be 18 or older to send a booking request, create an account or pay online. Ask the team before arranging participation for anyone under 18.":
    "Kailangan ay 18 pataas para magpadala ng booking request, gumawa ng account o magbayad online. Tanungin muna ang team bago ayusin ang pagsali ng wala pang 18.",
  "Open before launch": "Bukas pa bago ang launch",
  "Terms that still need an owner decision.": "Mga terms na kailangan pa ng desisyon ng owner.",
  "These are not hidden or guessed. The BaseCamp team will publish the final terms here and in the":
    "Hindi nakatago o hinuhulaan ang mga ito. Ilalathala ng BaseCamp team ang final terms dito at sa",
  "terms of use": "terms of use",
  "Booking window": "Booking window",
  "Late cancellation": "Late cancellation",
  "No-shows": "Mga no-show",
  "Whether a missed class uses a class-pack credit or triggers another account consequence.":
    "Kung gagamit ng class-pack credit ang hindi nadaluhang class o may ibang consequence sa account.",
  "Waitlist": "Waitlist",
  "Membership freeze": "Membership freeze",
  "Whether and for how long you can pause a membership.": "Kung puwede at gaano katagal mo puwedeng i-pause ang membership.",
  "Other refunds": "Iba pang refund",
  "Cancellation and refund windows for memberships, recovery appointments, camps and group bookings.":
    "Cancellation at refund windows para sa memberships, recovery appointments, camps at group bookings.",
  "Participation age": "Edad para sumali",
  "The youngest age allowed to train or use recovery facilities, and the supervision rules for under-18s.":
    "Ang pinakabatang edad na puwedeng mag-train o gumamit ng recovery facilities, at supervision rules para sa wala pang 18.",
  "Nothing in these rules limits rights provided by Philippine consumer law.":
    "Walang nililimitahang karapatan sa ilalim ng Philippine consumer law ang mga tuntuning ito.",
  "Have a question these do not answer yet?": "May tanong na hindi pa nasasagot dito?",
};
