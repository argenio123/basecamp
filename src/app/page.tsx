import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import HomeScrollReveal from "@/components/HomeScrollReveal";
import ProgramCoverflow from "@/components/ProgramCoverflow";
import SocialGallery from "@/components/SocialGallery";
import HomeHeroMedia from "@/components/home/HomeHeroMedia";
import HomeOfferModal from "@/components/home/HomeOfferModal";
import DestinationPillars from "@/components/home/DestinationPillars";
import Marquee from "@/components/features/Marquee";
import EarlyAccessLink from "@/components/members/EarlyAccessLink";
import { TrainAndRecover } from "@/components/home/HomeSections";
import HomeFoundingSpots from "@/components/home/HomeFoundingSpots";
import HomeHeroFounding from "@/components/home/HomeHeroFounding";
import AudienceMenu from "@/components/home/AudienceMenu";
import { getSiteContent } from "@/content/get";
import { formatDateLabel } from "@/content/format";
import type { SiteContent } from "@/content/types";
import { getData } from "@/i18n/data";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

// i18n (src/i18n/README.md): copy via t() / getData(), links via localHref(); /fil reuses this page (src/app/fil/page.tsx).
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: "BaseCamp CamSur | Train. Transform. Thrive." },
    description: getData("brand").POSITIONING_LINE,
    alternates: alternatesFor("/"),
  };
}

const gretaros = localFont({
  src: "./fonts/Gretaros-Regular.otf",
  display: "swap",
  weight: "400",
  style: "normal",
});

const destinationPillars = [
  {
    title: "TRAIN",
    description: "Purpose-built performance zones for CrossFit-style training, functional fitness, and endurance work in an outdoor setting.",
    href: "/facilities/training",
    image: "/images/facilities/1st floor- crossfit area-v2.webp",
    imagePosition: "center",
  },
  {
    title: "TRANSFORM",
    description: "Recovery that starts with an ice bath and sauna at launch, with contrast therapy, plunge pools and a full wellness level planned.",
    href: "/facilities/recovery",
    image: "/images/facilities/2F Plunge.webp",
    imagePosition: "center",
  },
  {
    title: "THRIVE",
    description: "Community spaces are planned for launch; longer-stay programmes are a Phase 2 concept with details TBC.",
    href: "/facilities/lifestyle",
    image: "/images/facilities/1st floor- cafeteria-v2.webp",
    imagePosition: "center",
  },
];

/**
 * First-screen status line: where the project stands and what a visitor can do now. Built only from content settings
 * (launch phase, opening date, founding offer), so the admin's launch switch updates the hero with everything else.
 */
function heroStatus(settings: SiteContent["settings"]): string {
  if (settings.launchPhase === "live") return t("Now open");
  if (settings.launchPhase === "soft-opening") return t("Soft opening · Early memberships open");
  const opening = /^\d{4}-\d{2}-\d{2}$/.test(settings.openingDate) ? formatDateLabel(settings.openingDate) : "";
  const offer = settings.founding.enabled ? t("Founding memberships open") : t("Early access open");
  return `${opening ? t("Opening {date}", { date: opening }) : t("Now being built")} · ${offer}`;
}

// Static: only awaits the cached getSiteContent() (spec §0.17; docs 01-directives/use-cache.md).
export default async function Home() {
  const c = await getSiteContent();
  const instagram = c.settings.socials.find((s) => s.platform === "Instagram" && s.url);
  // Cheapest visible monthly membership, for the offer modal's "As low as" headline.
  const memberPrices = (c.pricing.groups.find((g) => g.id === "memberships")?.items ?? []).filter((i) => i.visible && i.price).map((i) => i.price!.min);
  const lowestMembership = memberPrices.length ? Math.min(...memberPrices) : null;
  const { SECTION_FEATURES } = getData("features");
  const { WORKOUT_TYPES } = getData("workout-types");
  const destinations = destinationPillars.map((d) => ({ ...d, description: t(d.description), href: localHref(d.href) }));

  return (
    <>
      <HomeScrollReveal />
      <HomeOfferModal offer={c.settings.founding} fromPrice={lowestMembership} />
      <div className="sticky-hero-curtain">
        <section className="home-hero">
          <HomeHeroMedia />
          <div className="home-hero-shade" />
          {/* First screen: what BaseCamp is, where, its status, and the one main action (membership plans). */}
          <div className="home-hero-content hm-hero-copy">
            <div className="hm-hero-text">
              <p className="hm-hero-status">{heroStatus(c.settings)}</p>
              <h1 className={`hm-hero-title ${gretaros.className}`}><span className="hm-hero-line">{t("Train & recover")}</span> <span className="hm-hero-line">{t("in Pili, CamSur")}</span></h1>
              <p className="hm-hero-lede">{t("A gym, coached classes and recovery (ice bath and sauna at launch) in one place, in Camarines Sur, Philippines.")}</p>
              {/* Live proof: how many of the founding places are taken (cached count; links to #founding-spots). */}
              <HomeHeroFounding founding={c.settings.founding} />
            </div>
            <div className="button-row home-hero-actions hm-hero-actions">
              <EarlyAccessLink className={`button home-hero-cta home-hero-cta--primary ${gretaros.className}`}>{t("Join early access")} <span aria-hidden="true">&rarr;</span></EarlyAccessLink>
              <Link href={localHref("/facilities")} className={`button home-hero-cta home-hero-cta--secondary ${gretaros.className}`}>{t("See the facilities")}</Link>
            </div>
          </div>
          <div className={`hero-index shell ${gretaros.className}`}><span>TRAIN</span><span>TRANSFORM</span><span>THRIVE</span></div>
        </section>

        <section className="destination-intro section">
          <div className="shell">
            {/* h2: the page's h1 is the hero headline above. hm-intro-title keeps this heading's display size (home.css). */}
            <h2 className={`hm-intro-title ${gretaros.className}`} data-home-reveal>
              {t("A new integrated")}<br />
              {t("sports, fitness")}<br />
              {t("& wellness destination")}
            </h2>
            <p className="destination-summary" data-home-reveal data-home-reveal-delay="short">{t("BaseCamp CamSur is a planned sports-tourism destination bringing structured training, planned recovery spaces, outdoor activity, and community together in CamSur.")}</p>
            <DestinationPillars destinations={destinations} titleClassName={gretaros.className} />
          </div>
        </section>
      </div>

      <Marquee text={SECTION_FEATURES.home.marquee} tone="dark" className={`${gretaros.className} ft-marquee--brand`} gymMarks />

      {/* "Who are you?": one way in per visitor (first time, local member, traveling athlete, group or team). */}
      <AudienceMenu titleClassName={gretaros.className} />

      <section id="ways-to-move" className="section section-dark hm-section" data-home-reveal>
        <ProgramCoverflow titleClassName={gretaros.className} programs={WORKOUT_TYPES.map((w) => ({ title: w.title, description: w.description, image: w.image, href: localHref(`/classes/styles/${w.slug}`) }))} />
        <div className="shell section-link" data-home-reveal><Link href={localHref("/classes")} className="text-link light">{t("Explore all classes")}</Link></div>
      </section>

      {/* Stage 4 removes the duplicate site-directory, persona tabs and daily-rhythm strip. Their canonical
          destinations remain available through the navigation, programme pages and Schedule. */}
      <TrainAndRecover c={c} titleClassName={gretaros.className} />
      {c.home.social.enabled && <SocialGallery socials={c.settings.socials} titleClassName={gretaros.className} eyebrow={c.gallery.eyebrow} title={c.gallery.title} intro={c.gallery.intro} posts={c.gallery.posts} followHref={instagram?.url ?? ""} handle={instagram?.handle || undefined} />}
      {/* Founding offer with the live "X of 100 founding spots taken" counter (cached, so the page stays static). */}
      <HomeFoundingSpots founding={c.settings.founding} titleClassName={gretaros.className} />
    </>
  );
}
