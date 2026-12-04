// Draft translations — to be reviewed by a native speaker.
// Filipino draft of src/data/articles.ts (guide articles, 4 Dec 2026). Same export names; anything missing shows in English.
import type * as EN from "@/data/articles";
import type { Localized } from "../localized";

export const ARTICLES_UI: Localized<typeof EN.ARTICLES_UI> = {
  eyebrow: "Mga guide at artikulo",
  title: "Mag-train, mag-race, mag-recover, kumain.",
  intro: "Maiikli at praktikal na guide para sa hybrid athletes, kasama ang pagkaing Pilipino at training trip sa CamSur.",
  categories: { training: "Training plan", race: "Race guide", recovery: "Recovery", food: "Pagkain", trip: "Training trip" },
  readTime: "{n} minutong basa",
  read: "Basahin ang guide",
  more: "Iba pang guide",
  allGuides: "Lahat ng guide",
  disclaimer: "Pangkalahatang gabay, hindi medical advice. Kung may injury ka, buntis, o may medical condition, kumonsulta muna sa doktor bago baguhin ang training mo.",
};

export const ARTICLES: Localized<typeof EN.ARTICLES> = [
  {
    "slug": "first-hybrid-race-12-weeks",
    "category": "training",
    "minutes": 5,
    "image": "/images/programs/generated/functional-training.webp",
    "title": "Ang una mong hybrid race: 12-week na plano",
    "summary": "Tatlong phase na magdadala sa iyo mula sa regular na training hanggang sa kumpiyansang unang race.",
    "imageAlt": "Atletang nagtutulak ng weighted sled",
    "sections": [
      {
        "title": "Linggo 1–4: buuin ang base",
        "body": "Mag-train nang apat na araw kada linggo: dalawang takbo, isang strength session at isang station session. Panatilihing madali ang bawat takbo, iyong kaya mo pang makipag-usap.",
        "points": [
          "Pag-aralan ang bawat station gamit ang magaang load",
          "Dagdagan ng 5–10 minuto ang pinakamahaba mong takbo bawat linggo",
          "Matulog at kumain nang maayos bago magdagdag ng intensity"
        ]
      },
      {
        "title": "Linggo 5–8: pagdugtungin ang mga piraso",
        "body": "Simulan ang pagdugtong ng takbo at station, gaya ng sa race. Ang isang session kada linggo ang magiging race simulation mo.",
        "points": [
          "Tumakbo ng 1 km, saka gumawa ng isang station, tatlo hanggang apat na beses",
          "Sanayin ang diretsong pagbalik sa pagtakbo mula sa station",
          "Panatilihin ang isang madaling takbo bawat linggo"
        ]
      },
      {
        "title": "Linggo 9–12: patalasin at mag-taper",
        "body": "Gumawa ng isang mas mahabang simulation sa race pace sa week 10. Pagkatapos, bawasan ng ikatlong bahagi ang training mo sa huling dalawang linggo para fresh ka pagdating ng race.",
        "points": [
          "Ulitin sa training ang almusal mo sa race day",
          "Siguraduhing nagamit na at komportable na ang sapatos at gamit mo",
          "Magpahinga sa araw bago ang race"
        ]
      }
    ]
  },
  {
    "slug": "running-for-hybrid-racing",
    "category": "training",
    "minutes": 4,
    "image": "/images/programs/generated/endurance.webp",
    "title": "Pagtakbo para sa hybrid racing",
    "summary": "Karamihan ng hybrid race ay takbo. Ganito buuin ang engine sa pagitan ng mga station.",
    "imageAlt": "Atletang tumatakbo sa endurance session",
    "sections": [
      {
        "title": "Karamihan madali, may ilang mabigat",
        "body": "Panatilihing madali ang mga apat sa bawat limang takbo. Ang madaling takbo ang bumubuo ng base na sasandalan mo kapag pagod na ang binti mo sa mga station."
      },
      {
        "title": "Isang quality session kada linggo",
        "body": "Pumili ng intervals (halimbawa 6 × 1 km sa race pace na may 90 segundong pahinga) o steady na tempo run. Hindi pareho sa iisang linggo habang nagbu-build up ka."
      },
      {
        "title": "Tumakbo kahit pagod ang binti",
        "body": "Minsan sa isang linggo, tumakbo agad pagkatapos ng lunges o wall balls. Natututo kang bumalik sa pace mo kapag humihirap na ang race.",
        "points": [
          "Magsimula nang mas mabagal kaysa sa pakiramdam mong tama",
          "Paikliin ang hakbang at panatilihing mabilis ang cadence",
          "Tumingin sa harap, i-relax ang balikat"
        ]
      }
    ]
  },
  {
    "slug": "strength-for-the-stations",
    "category": "training",
    "minutes": 4,
    "image": "/images/programs/stations/sled-push-man.jpg",
    "title": "Strength para sa mga station",
    "summary": "Ginagantimpalaan ng sleds, carries at lunges ang lakas na kaya mong ulit-ulitin. Ito ang mga lift na tumatawid sa race.",
    "imageAlt": "Atletang nagtutulak ng sled",
    "sections": [
      {
        "title": "Binti at balakang",
        "body": "Ang squats, split squats at deadlifts ang bumubuo ng tulak para sa sled push at lunges. Sapat na ang dalawang session kada linggo.",
        "points": [
          "3–4 sets ng 6–10 kontroladong reps",
          "Mag-iwan ng isa o dalawang rep sa reserba"
        ]
      },
      {
        "title": "Grip at core",
        "body": "Pinapanatili ka ng farmers carries at planks na nakatayo nang tuwid kahit pagod. Magbuhat nang mabigat sa maikling distansya, saka lakarin ang race distance nang mas magaan."
      },
      {
        "title": "Sanayin ang galaw, hindi lang ang bigat",
        "body": "Kasinghalaga ng lakas ang sled technique: mababang anggulo ng katawan, maiikli at steady na hakbang, at naka-lock na braso. I-video ang isang set para ma-check ang posisyon mo."
      }
    ]
  },
  {
    "slug": "training-in-heat-and-humidity",
    "category": "training",
    "minutes": 4,
    "image": "/images/programs/generated/endurance.webp",
    "title": "Training sa init at alinsangan",
    "summary": "Pinababagal ng mainit at maalinsangang araw ang lahat. Planuhin ito sa halip na labanan.",
    "imageAlt": "Atletang nagte-train sa labas sa mainit na araw",
    "sections": [
      {
        "title": "Bigyan ng oras ang katawan mo",
        "body": "Isa hanggang dalawang linggo ng regular na training sa init bago makapag-adapt ang katawan. Magsimula sa mas maiikling session at unti-unting dagdagan."
      },
      {
        "title": "Mag-train nang maaga o gabi",
        "body": "Mas malamig ang mga session sa umaga at gabi. Doon ilagay ang pinakamabibigat na effort, at sa tanghali, sundin ang effort, hindi ang pace."
      },
      {
        "title": "Alamin kung kailan titigil",
        "body": "Tumigil at magpalamig kung nahihilo ka, nalilito, tumigil ang pagpapawis o nasusuka. Magpahinga sa lilim, uminom at sabihan ang coach o staff.",
        "points": [
          "Magsuot ng magaan at presko na damit",
          "Uminom bago ka pa mauhaw",
          "I-pace ayon sa hinga at effort"
        ]
      }
    ]
  },
  {
    "slug": "the-eight-stations-explained",
    "category": "race",
    "minutes": 5,
    "image": "/images/programs/stations/sled-pull.jpg",
    "title": "Ang walong station, ipinaliwanag",
    "summary": "Ano ang hinihingi sa iyo ng bawat HYROX-style na station, at isang tip para sa bawat isa.",
    "imageAlt": "Atletang humihila ng sled gamit ang lubid",
    "sections": [
      {
        "title": "Mga engine station",
        "body": "Sinusubok ng SkiErg at rowing ang engine mo. Humanap ng pace na kaya mong panatilihin sa buong race, saka bumilis sa huling 200 m.",
        "points": [
          "SkiErg: mag-hinge sa balakang, hindi lang sa braso",
          "Rowing: binti muna, saka likod, saka braso"
        ]
      },
      {
        "title": "Mga strength station",
        "body": "Sinusubok ng sled push, sled pull, burpee broad jumps at sandbag lunges ang binti mo habang pagod.",
        "points": [
          "Sled push: mababa at steady, walang tigil",
          "Sled pull: lakarin pabalik ang lubid, kamay-sa-kamay",
          "Lunges: humakbang nang sapat na haba para hindi sumayad ang tuhod sa sahig, sa steady na ritmo"
        ]
      },
      {
        "title": "Mga finisher",
        "body": "Huli sa race dumarating ang farmers carry at wall balls. Hatiin ang wall balls sa planadong sets bago ka magsimula, at tuloy-tuloy lang sa carry."
      }
    ]
  },
  {
    "slug": "how-to-pace-a-hybrid-race",
    "category": "race",
    "minutes": 4,
    "image": "/images/programs/generated/strength-conditioning.webp",
    "title": "Paano mag-pace sa hybrid race",
    "summary": "Sa ikalawang kalahati nananalo ang race. Magsimula nang mas mabagal kaysa sa iniisip mo at magtira para sa dulo.",
    "imageAlt": "Atletang nagpe-pace sa race simulation",
    "sections": [
      {
        "title": "Itakda ang run pace mo",
        "body": "Mas mabagal ang race-run pace mo kaysa sa 1 km pace mo kapag fresh ang binti. Gamitin ang mga simulation para mahanap ang pace na kaya mong ulitin nang walong beses."
      },
      {
        "title": "Gamitin ang mga station para bawiin ang hinga",
        "body": "Gumalaw nang steady sa mga station at iwasan ang maiikling sprint na sinusundan ng mahabang tigil. Mas maraming oras ang nauubos sa mahabang tigil kaysa sa mas mabagal pero steady na pace."
      },
      {
        "title": "Planuhin ang huling ikatlong bahagi",
        "body": "Alamin kung saan ka magtutulak nang todo: kadalasan pagkatapos ng huling sled. Hanggang doon, magpigil nang kaunti.",
        "points": [
          "Isulat ang target splits mo sa braso o relo",
          "Huwag habulin ang iba sa unang kilometro"
        ]
      }
    ]
  },
  {
    "slug": "race-week-checklist",
    "category": "race",
    "minutes": 4,
    "image": "/images/programs/generated/functional-training.webp",
    "title": "Race week: checklist kada araw",
    "summary": "Ano ang gagawin, kakainin at iimpakihin sa huling pitong araw bago ang race.",
    "imageAlt": "Atletang naghahanda ng race gear",
    "sections": [
      {
        "title": "Lunes hanggang Miyerkules",
        "body": "Panatilihing maikli at matalas ang training: ilang race-pace effort, walang bagong exercise at walang sobrang bigat na session.",
        "points": [
          "Kumpirmahin ang petsa, venue at start wave sa page ng organizer",
          "Mag-book ng transport papunta sa packet collection"
        ]
      },
      {
        "title": "Huwebes at Biyernes",
        "body": "Magpahinga o gumalaw nang magaan. Kainin ang karaniwan mong pagkain na may kaunting dagdag na kanin o ibang carbohydrate, at uminom nang regular.",
        "points": [
          "Iimpake ang sapatos, dalawang set ng damit, gloves kung pinapayagan, snacks at ID",
          "I-charge ang relo at phone mo"
        ]
      },
      {
        "title": "Race day",
        "body": "Kainin ang almusal na na-practice mo, dumating nang maaga at mag-warm-up nang 10–15 minuto. Magsimula nang kalmado at sundin ang plano mo."
      }
    ]
  },
  {
    "slug": "racing-as-a-pair-or-relay",
    "category": "race",
    "minutes": 3,
    "image": "/images/programs/generated/strength-conditioning.webp",
    "title": "Pag-race bilang pares o relay team",
    "summary": "Magandang unang race ang doubles at relays. Ganito maghati ng trabaho at manatiling magkasabay.",
    "imageAlt": "Dalawang atletang nagte-train nang magkasama",
    "sections": [
      {
        "title": "Maghati ayon sa lakas",
        "body": "Planuhin kung sino ang mangunguna sa bawat station bago ang race day. Mas pinapanatili kayong fresh ng maiikling palitan kaysa mahahabang turn."
      },
      {
        "title": "Tumakbo nang magkasama",
        "body": "Sa doubles, magkasama kayong tumatakbo, kaya ang pace ay ang komportableng pace ng mas mabagal na partner. Pagkasunduan ito sa training."
      },
      {
        "title": "Mag-usap nang simple",
        "body": "Gumamit ng maiikling tawag gaya ng \"switch\", \"sampu pa\" at \"go\". Mag-practice ng isang buong simulation nang magkasama bago ang race."
      }
    ]
  },
  {
    "slug": "sauna-and-ice-bath-first-timers",
    "category": "recovery",
    "minutes": 4,
    "image": "/images/facilities/2F Plunge.webp",
    "title": "Sauna at ice bath: guide para sa first-timer",
    "summary": "Paano subukan nang ligtas ang init at lamig, at paano ito isasabay sa training.",
    "imageAlt": "Render ng mga plunge pool ng BaseCamp",
    "sections": [
      {
        "title": "Magsimula nang maikli",
        "body": "Subukan ang ilang minuto sa sauna at wala pang isang minuto sa ice bath. Dagdagan lang ang oras kung maayos ang pakiramdam mo. Sa BaseCamp, may attendant sa recovery level.",
        "points": [
          "Maligo muna bago magsimula",
          "Uminom ng tubig bago at pagkatapos",
          "Umalis kung nahihilo ka o masama ang pakiramdam"
        ]
      },
      {
        "title": "Isabay sa training",
        "body": "Maraming atleta ang inilalayo ang ice bath sa mga strength session na gusto nilang pag-adapt-an, at ginagamit ang sauna para mag-relax sa dulo ng araw. Pansinin kung ano ang nakakatulong sa tulog mo at sa pagiging handa mo kinabukasan."
      },
      {
        "title": "Kumonsulta muna sa doktor kung…",
        "body": "buntis ka, o may kondisyon ka sa puso, blood pressure o sirkulasyon, o anumang kondisyon na naaapektuhan ng init o lamig. Ang sauna at ice bath sa BaseCamp ay para sa edad 18 pataas."
      }
    ]
  },
  {
    "slug": "sleep-and-rest-days",
    "category": "recovery",
    "minutes": 3,
    "image": "/images/programs/generated/endurance.webp",
    "title": "Tulog at rest days",
    "summary": "Ang training ang stimulus; habang nagpapahinga ka ikaw umuunlad. Gawing bahagi ng plano ang pahinga.",
    "imageAlt": "Atletang nagre-recover pagkatapos ng training",
    "sections": [
      {
        "title": "Protektahan ang tulog mo",
        "body": "Targetin ang pito hanggang siyam na oras. Panatilihin ang regular na oras ng pagtulog, malamig at madilim na kuwarto, at walang screen sa huling kalahating oras."
      },
      {
        "title": "Magplano ng rest days",
        "body": "Kumuha ng kahit isang buong rest day kada linggo, at mas magaang linggo kada apat hanggang anim na linggo."
      },
      {
        "title": "Pakinggan ang warning signs",
        "body": "Hindi magandang tulog, bigat sa binti na tumatagal nang ilang araw, o nawawalang gana sa training ay senyales na magdahan-dahan muna nang ilang araw."
      }
    ]
  },
  {
    "slug": "fifteen-minute-mobility-routine",
    "category": "recovery",
    "minutes": 3,
    "image": "/images/programs/generated/strength-conditioning.webp",
    "title": "15-minutong mobility routine",
    "summary": "Limang galaw para sa balakang, bukung-bukong at upper back, ang mga bahaging pinakapinapagod ng hybrid racing.",
    "imageAlt": "Atletang nag-i-stretch sa mat",
    "sections": [
      {
        "title": "Ang routine",
        "body": "Gawin ang bawat galaw nang mga dalawa hanggang tatlong minuto, dahan-dahan at walang sakit.",
        "points": [
          "Deep squat hold, kumapit sa isang bagay kung kailangan",
          "Kneeling hip-flexor stretch, bawat gilid",
          "Ankle rocks sa pader",
          "Thoracic rotations nang naka-all fours",
          "Hamstring floss nang nakahiga"
        ]
      },
      {
        "title": "Kailan ito gagawin",
        "body": "Pagkatapos ng madaling takbo, bago matulog o sa rest day. Mas epektibo ang limang minuto halos araw-araw kaysa isang oras minsan sa isang linggo."
      }
    ]
  },
  {
    "slug": "the-week-after-a-race",
    "category": "recovery",
    "minutes": 3,
    "image": "/images/programs/generated/functional-training.webp",
    "title": "Ang linggo pagkatapos ng race",
    "summary": "Paano mag-recover nang maayos at bumalik nang mas malakas.",
    "imageAlt": "Mga atletang nagre-relax pagkatapos ng race",
    "sections": [
      {
        "title": "Araw 1–3",
        "body": "Maglakad, mag-stretch nang marahan at matulog. Kumain nang maayos, may protein sa bawat kain. Iwasan muna ang mabigat na training."
      },
      {
        "title": "Araw 4–7",
        "body": "Bumalik sa madaling takbo at magaang strength work. Panatilihing mababa ang intensity hanggang bumalik sa normal ang pakiramdam ng binti mo."
      },
      {
        "title": "Suriin ang race mo",
        "body": "Isulat ang splits mo, kung ano ang naging maganda at isang bagay na dapat pang ayusin. Ang tala na iyon ang huhubog sa susunod mong training block."
      }
    ]
  },
  {
    "slug": "fuel-training-with-filipino-food",
    "category": "food",
    "minutes": 4,
    "image": "/images/facilities/1st floor- cafeteria-v2.webp",
    "title": "Pag-fuel ng training gamit ang pagkaing Pinoy",
    "summary": "Hindi mo kailangan ng espesyal na pagkain. Ganito sinasagot ng mga pamilyar na pagkaing Pinoy ang kailangan ng hybrid training.",
    "imageAlt": "Render ng café ng BaseCamp",
    "sections": [
      {
        "title": "Buuin ang plato",
        "body": "Kalahating gulay, sangkapat na kanin o ibang carbohydrate, sangkapat na protein. Dagdagan ang kanin sa mabibigat na training day.",
        "points": [
          "Protein: manok, isda, itlog, tofu, pork adobo sa tamang dami",
          "Gulay: pinakbet, ginisang gulay, laing",
          "Carbohydrate: kanin, kamote, saging na saba"
        ]
      },
      {
        "title": "Mga paborito sa Bicol",
        "body": "Malinamnam sa gata at sili ang laing at Bicol express. I-enjoy ang mga ito, pero ilayo ang mabibigat at maaanghang na ulam sa mga oras bago ang mabigat na session."
      },
      {
        "title": "Mga snack na swak",
        "body": "Saging na saba, nilagang kamote, pandesal na may itlog o isang dakot ng pili nuts ang nagbibigay ng steady na energy sa pagitan ng mga session."
      }
    ]
  },
  {
    "slug": "race-day-breakfast-filipino-way",
    "category": "food",
    "minutes": 3,
    "image": "/images/facilities/1st floor- cafeteria-v2.webp",
    "title": "Almusal sa race day, sa paraang Pinoy",
    "summary": "Simple at pamilyar na almusal na hindi bibigat sa tiyan bago ang race.",
    "imageAlt": "Render ng café ng BaseCamp",
    "sections": [
      {
        "title": "Kumain dalawa hanggang tatlong oras bago",
        "body": "Pumili ng madaling matunaw na may carbohydrate at kaunting protein.",
        "points": [
          "Kanin na may itlog at kaunting tinapa",
          "Pandesal na may peanut butter at saging",
          "Champorado (hindi masyadong mabigat) o oatmeal"
        ]
      },
      {
        "title": "Iwasan ang mga sorpresa",
        "body": "Iwasan ang sobrang mamantika, sobrang maanghang o bagong pagkain sa umaga ng race. Subukan muna ang almusal mo bago ang mahabang training session."
      },
      {
        "title": "Mag-top up bago ang start",
        "body": "Isang saging o maliit na snack 30–60 minuto bago ang start, at paunti-unting higop ng tubig."
      }
    ]
  },
  {
    "slug": "hydration-in-the-tropics",
    "category": "food",
    "minutes": 3,
    "image": "/images/programs/generated/endurance.webp",
    "title": "Hydration sa tropiko",
    "summary": "Gaano karami ang iinumin, at kailan hindi sapat ang tubig lang.",
    "imageAlt": "Atletang umiinom ng tubig habang nagte-train",
    "sections": [
      {
        "title": "Uminom buong araw",
        "body": "Magandang pang-araw-araw na gabay ang maputlang dilaw na ihi. Magdala ng water bottle sa halip na uminom nang marami nang minsanan."
      },
      {
        "title": "Palitan ang asin sa mahahaba at pawisang araw",
        "body": "Pagkatapos ng mahahabang session sa init, magdagdag ng electrolytes o maalat na snack. Nakakatulong ang buko juice (sabaw ng buko), pero hindi ito sapat nang mag-isa kapag sobrang pawis."
      },
      {
        "title": "Huwag sobrahan",
        "body": "Delikado rin ang pag-inom nang mas marami kaysa sa ipinapawis mo. Uminom ayon sa uhaw habang nasa race, dagdag ang planadong higop sa mga water station."
      }
    ]
  },
  {
    "slug": "plan-a-training-week-in-pili",
    "category": "trip",
    "minutes": 4,
    "image": "/images/visit/generated/camps-and-trips-arrival.webp",
    "title": "Magplano ng training week sa Pili",
    "summary": "Flights, matutuluyan, pag-ikot at magkano ang isang linggo.",
    "imageAlt": "Mga training camp guest na dumarating dala ang travel bags",
    "sections": [
      {
        "title": "Paano makarating",
        "body": "Lumipad papuntang Naga Airport, na nasa Pili mismo (mga 3 km mula sa BaseCamp), o sa Bicol International Airport malapit sa Legazpi (mga 70–77 km, 1.5–3 oras sa daan). Tingnan ang flight schedule bago mag-book."
      },
      {
        "title": "Saan tutuloy at magkano",
        "body": "Nagsisimula ang budget rooms sa Pili sa mga US$13–33 kada gabi. Ang buong budget week para sa isang tao, kasama ang pagkain, pag-ikot at training, ay mga Php 8,750–19,150. Nasa getting-here page ang breakdown."
      },
      {
        "title": "Hubugin ang linggo mo",
        "body": "Mag-train nang todo sa tatlo o apat na araw, maglaan ng isang outdoor day, at gamitin ang sauna at ice bath sa mas magaang araw. Ang camp package ang magpaplano ng linggo mo."
      }
    ]
  },
  {
    "slug": "outdoor-training-around-camsur",
    "category": "trip",
    "minutes": 3,
    "image": "/images/visit/generated/why-camsur-lake-training.webp",
    "title": "Outdoor training sa paligid ng CamSur",
    "summary": "Trails, tubig at bundok: mga paraan para mag-train sa labas sa paligid ng Pili.",
    "imageAlt": "Mga atletang nagte-train sa tabi ng tubig sa Camarines Sur",
    "sections": [
      {
        "title": "Mount Isarog",
        "body": "May mga trail sa gubat ang national park sa itaas ng Naga. Nagsisimula ang main trail sa Panicuason sa Naga City, at ang pag-akyat sa tuktok ay buong-araw na hike na walo hanggang sampung oras. Kumuha muna ng park permit at sumama sa guide."
      },
      {
        "title": "Sa tubig",
        "body": "Ang CamSur Watersports Complex, sa parehong Capitol Complex ng BaseCamp, ay may cable wakeboarding: masayang active rest na hapon (hiwalay ang bayad)."
      },
      {
        "title": "Mag-ingat sa labas",
        "body": "Magsimula nang maaga para iwas init, magdala ng tubig, sabihan ang isang tao ng ruta mo at tingnan ang panahon. Nadudulas ang trails kapag malakas ang ulan."
      }
    ]
  }
];
