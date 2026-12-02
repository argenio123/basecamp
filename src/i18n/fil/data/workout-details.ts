// Filipino draft of src/data/workout-details.ts. Statement lines keep the English limit of ≤27 characters per line
// (headline size). Zone hrefs, images and sizes are identical to the English file. stepImage() has no text: use the
// English module.
import type { WorkoutDetail } from "@/data/workout-details";

const TRAINING_ZONE = { title: "Mga training zone", href: "/facilities/training", image: "/images/facilities/facility-render-a1-2.jpg", imageAlt: "Render ng training building ng BaseCamp CamSur", width: 1807, height: 802 };
const OUTDOOR_ZONE = { title: "Outdoor training facility", href: "/facilities/training", image: "/images/facilities/facility-landscape.jpg", imageAlt: "Ang open-air training field sa tabi ng BaseCamp CamSur", width: 1920, height: 1080 };

export const WORKOUT_DETAILS: Record<string, WorkoutDetail> = {
  "skierg-conditioning": {
    statement: ["Hinge. Pull. Reset.", "I-practice ang cadence.", "Gawin ang intervals."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa SkiErg setup, cadence practice at 1,000 m efforts. TBC pa ang final class format, facilitator at tracking details.",
    gains: ["Hinge-and-pull setup, na nakatuon sa pagkakasunod ng bawat bahagi ng stroke.", "Cadence practice gamit ang napiling stroke rate at machine display.", "Full-body intervals na may work at reset periods ayon sa final class plan."],
    steps: [
      "I-practice ang hinge, hila at reset sa tabi ng makina sa magaan na pace.",
      "Hanapin ang stroke rate na kaya mong panatilihin: tuloy-tuloy na hila, swabeng paghinga, iisang numero sa monitor.",
      "Gawin ang maiikling effort at 1,000 m pieces ayon sa kumpirmadong session plan.",
      "Tapusin sa magaan na reset at i-record ang session kung kasama ang tracking.",
    ],
    zone: TRAINING_ZONE,
  },
  "sled-push": {
    statement: ["Itakda ang angle.", "I-practice ang hakbang.", "Gawin ang 50 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa sled setup, body-angle practice at 50 m push intervals. TBC pa ang final load, facilitator at class format.",
    gains: ["Body-angle setup bago gumalaw ang sled.", "Loaded step practice gamit ang load na pinili para sa kumpirmadong session.", "50 m intervals na may work at reset periods ayon sa final class plan."],
    steps: [
      "Itakda ang anggulo ng katawan: kamay sa poles, mababa ang balakang, tuwid na linya mula ulo hanggang sakong.",
      "I-practice ang maiikling tulak habang pinananatili ang napiling body position.",
      "Gawin ang loaded 50 m pushes sa load na nakumpirma para sa session.",
      "Maglakad-lakad, huminga, at mag-reset bago ang susunod na set o station.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "sled-pull": {
    statement: ["Itakda ang stance.", "Salitan ang kamay.", "Gawin ang 50 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa sled-pull setup, hand-over-hand rhythm at 50 m intervals. TBC pa ang final load, facilitator at class format.",
    gains: ["Brace-position practice bago simulan ang bawat pull.", "Hand-over-hand rhythm gamit ang lubid at napiling sled load.", "Loaded pulls na nakatuon sa stance at direksiyon ng sled."],
    steps: [
      "Mag-brace sa mababang athletic stance: masikip ang core, nakatanim ang paa, hawak ang lubid.",
      "I-practice ang repeatable hand-over-hand rhythm gamit ang lubid.",
      "Gawin ang loaded pulls sa distansyang nakatakda sa kumpirmadong session plan.",
      "Huminto, i-reset ang equipment, at maghanda para sa susunod na round.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "burpee-broad-jumps": {
    statement: ["Itakda ang landing.", "Ulitin ang sequence.", "Gawin ang 80 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa landing setup, burpee-jump rhythm at 80 m intervals. TBC pa ang final facilitator at class format.",
    gains: ["Landing setup bago pagdugtungin ang mga galaw.", "Burpee-jump rhythm na pina-practice bilang repeatable sequence.", "Distance intervals gamit ang lane length na nakumpirma para sa session."],
    steps: [
      "Mag-practice ng malambot at kontroladong landing, at ng chest-to-floor burpee sa sarili mong pace.",
      "Pagdugtungin ang mga burpee sa rhythm na kaya mong ulitin, hininga sa hininga.",
      "Distance sets: burpee, talon pasulong, ulit, hanggang matapos ang lane.",
      "Huminto sa dulo ng lane at mag-reset bago ang susunod na round.",
    ],
    zone: TRAINING_ZONE,
  },
  rowing: {
    statement: ["Binti. Katawan. Braso.", "Hanapin ang rhythm mo.", "Sulitin ang bawat stroke."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa rowing setup, stroke-sequence practice at 1,000 m efforts. TBC pa ang final facilitator at tracking details.",
    gains: ["Stroke-sequence practice: binti, katawan, tapos braso.", "Split at stroke-rate practice gamit ang rower display.", "1,000 m intervals na may work at reset periods ayon sa final class plan."],
    steps: [
      "Ayusin ang foot straps at i-practice ang catch, drive at return sequence.",
      "Panatilihin ang tuloy-tuloy na stroke rate: binti muna, tapos katawan, tapos braso.",
      "Gawin ang working rows at 1,000 m pieces ayon sa kumpirmadong session plan.",
      "Tapusin sa magaan na row at i-reset ang machine.",
    ],
    zone: TRAINING_ZONE,
  },
  "farmers-carry": {
    statement: ["Itakda ang pick-up.", "Maglakad na may load.", "Gawin ang 200 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa pick-up setup, posture practice at 200 m loaded carries. TBC pa ang final load, facilitator at class format.",
    gains: ["Pick-up at set-down setup bago ang bawat carry.", "Posture practice habang naglalakad gamit ang napiling load.", "200 m carry intervals gamit ang lane plan na nakumpirma para sa session."],
    steps: [
      "I-brace ang core at ayusin ang balikat bago ang bawat buhat.",
      "Buhatin ang mga bigat nang patag ang likod, gamit ang lakas ng binti.",
      "May kargang carries sa malayong distansya: tuwid na postura, maiikli at mabilis na hakbang, walang pagmamadali.",
      "Ibaba nang kontrolado ang mga bigat at pagpagin ang grip.",
    ],
    zone: OUTDOOR_ZONE,
  },
  "sandbag-lunges": {
    statement: ["Itakda ang bag.", "I-practice ang hakbang.", "Gawin ang 100 m."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa sandbag position, step practice at 100 m loaded-lunge intervals. TBC pa ang final load, facilitator at class format.",
    gains: ["Sandbag-position setup bago ang unang lunge.", "Step-control practice habang dala ang napiling load.", "100 m intervals gamit ang lane plan na nakumpirma para sa session."],
    steps: [
      "Ipuwesto ang sandbag sa balikat at itayo nang tuwid ang postura.",
      "I-practice ang kontroladong hakbang gamit ang movement standard na nakumpirma para sa session.",
      "Distance sets sa lane, steady ang bag at tuwid ang katawan.",
      "Ibaba ang bag at i-stretch ang balakang, quads, at glutes.",
    ],
    zone: TRAINING_ZONE,
  },
  "wall-balls": {
    statement: ["Itakda ang target.", "Ulitin ang sequence.", "Gawin ang rep sets."],
    lead: "Nakaplanong HYROX-style station concept na nakatuon sa target setup, squat-throw rhythm at wall-ball rep sets. TBC pa ang final load, rep standard, facilitator at class format.",
    gains: ["Target at stance setup bago ang unang rep.", "Squat-throw rhythm na pina-practice bilang repeatable sequence.", "Rep sets gamit ang load at target na nakumpirma para sa session."],
    steps: [
      "Itakda ang taas ng target at stance bago ang unang rep.",
      "Humanap ng squat rhythm: pababa hanggang lalim, itulak pataas, saluhin, at ulitin.",
      "Gawin ang rep sets gamit ang standard na nakumpirma para sa session.",
      "Huminto, i-reset ang equipment, at tapusin ang session.",
    ],
    zone: TRAINING_ZONE,
  },
};
