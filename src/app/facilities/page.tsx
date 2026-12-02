import type { Metadata } from "next";
import { statFact } from "@/components/facilities/facts";
import { OverviewTemplate } from "@/components/nav/PageTemplates";
import ScheduleExplore from "@/components/schedule/ScheduleExplore";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { findPage } from "@/content/sitemap";
import { facilitiesVideo, facilitiesVideoFrame } from "@/data/brand";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { getLocale, t } from "@/i18n/server";
import { localizePage } from "@/i18n/sitemap";

// Static metadata object (node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md).
// /fil/facilities translates title and description by phrase lookup (localizedRoute, src/i18n/README.md).
export const metadata: Metadata = {
  title: "Facilities",
  description: "The planned BaseCamp CamSur facility in Camarines Sur: modern tropical design, 673 square meters of outdoor training, a recovery level, and spaces to stay longer.",
  alternates: alternatesFor("/facilities"),
};

// The overview uses the latest interior renders as one visual family. The hero remains the
// architectural walkthrough; these cards let visitors see the spaces they can actually use.
const FACILITY_PREVIEWS: Record<string, { description: string; image: string; imageAlt: string }> = {
  "/facilities/training": {
    description: "CrossFit-style area, gym and yoga studio.",
    image: "/images/facilities/1st floor- gym area-v2.webp",
    imageAlt: "Rendered interior of the BaseCamp gym with cardio and strength equipment",
  },
  "/facilities/recovery": {
    description: "Sauna and ice bath at launch; planned recovery rooms and therapy spaces.",
    image: "/images/facilities/2F Plunge.webp",
    imageAlt: "Rendered BaseCamp recovery level with hot and cold plunge pools",
  },
  "/facilities/lifestyle": {
    description: "Lobby, café, work area and lockers.",
    image: "/images/facilities/1st floor- cafeteria-v2.webp",
    imageAlt: "Rendered BaseCamp cafeteria with communal tables and warm timber finishes",
  },
};

// Facilities overview: hero, at-a-glance statement, facility categories, and CTA.
// Static rule (spec §0.17): only awaits the cached getSiteContent() ('use cache' + cacheTag, see
// node_modules/next/dist/docs/01-app/03-api-reference/01-directives/use-cache.md), so the page prerenders.
// Legacy #anchors (e.g. /facilities#recovery) are forwarded by the root layout's <HashForwarder />.
// Compressed H.264 copies of the 86 MB, 1920×1080 source (see facilitiesVideo): ~5.6 MB desktop, ~3.3 MB mobile.
// The "stat" hero covers the screen with the video (cropped around the centre) above a strip of facility stats.
const FACILITIES_HERO_VIDEO = {
  src: facilitiesVideo(1920, 1080),
  mobileSrc: facilitiesVideo(960, 540),
  tabletSrc: facilitiesVideo(1280, 720),
  poster: facilitiesVideoFrame(1280, 720),
};

/** Content stats (home.stats, "The first three stats also appear on the Facilities page") shown in the hero strip. */
const HERO_STATS = ["sqm", "zones", "floor"];

export default async function FacilitiesPage() {
  const c = await getSiteContent();
  const { FACILITIES_CTA, FACILITIES_HERO } = getData("facilities");
  const facilityPages = findPage("/facilities", c.programmes.featured)?.section.pages ?? [];

  return (
    <OverviewTemplate
      path="/facilities"
      hero={<PageHero {...FACILITIES_HERO} video={FACILITIES_HERO_VIDEO} variant="stat" facts={HERO_STATS.map((id) => statFact(c.home.stats.items, id))} />}
      glance={{
        summary: t("Training zones.\nA recovery level.\nSpaces to stay longer."),
        statement: true,
      }}
      cards={false}
      quote={false}
      marquee={false}
      cta={<CtaBand {...FACILITIES_CTA} />}
    >
      <ScheduleExplore
        eyebrow={t("Explore the facility")}
        title={t("Train. Recover. Stay.")}
        intro={t("Two floors. One connected space.")}
        items={facilityPages.flatMap((page) => {
          // Look up by the English href, then localise the label and link (/fil/facilities/… on Filipino pages).
          const preview = FACILITY_PREVIEWS[page.href];
          const { href, label } = localizePage(page, getLocale());
          return preview ? [{ href, label, summary: t(preview.description), image: preview.image, imageAlt: t(preview.imageAlt) }] : [];
        })}
      />

    </OverviewTemplate>
  );
}
