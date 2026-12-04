import type { FoundingOffer } from "@/content/types";
import { t } from "@/i18n/server";
import { getFoundingAvailability } from "@/lib/payments/founding";

/**
 * Home first screen: one live proof line with how many of the founding places are taken ("0 of 100 founding spots
 * taken · Be one of the first 100", "37 of 100 … · 63 spots left", "… · Only 15 left", or "Founding spots are full"),
 * with a slim bar. Links down to the founding section (#founding-spots, HomeFoundingSpots). Same count and rules as
 * the counter elsewhere (src/lib/payments/founding-status.ts); cached, so the home page stays static.
 * Shown while the founding offer and its public counter are on (admin: Settings · Founding).
 */
export default async function HomeHeroFounding({ founding }: { founding: FoundingOffer }) {
  if (!founding.enabled || !founding.showCounter) return null;
  const { cap, taken, left, state } = await getFoundingAvailability(founding);
  if (cap <= 0) return null;
  const takenText = t("{taken} of {cap} founding spots taken", { cap });
  const [before, after = ""] = takenText.split("{taken}");
  const rest = state === "unstarted" ? t("Be one of the first {cap}", { cap }) : state === "low" ? t("Only {left} left", { left }) : state === "open" ? t("{left} spots left", { left }) : "";
  const full = state === "full";
  const pct = Math.round((taken / cap) * 1000) / 10;
  return (
    <a className="hm-hero-founding" href="#founding-spots" data-state={state}>
      <span className="hm-hero-founding-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
      <span className="hm-hero-founding-text">
        {full ? <strong>{t("Founding spots are full")}</strong> : <>{before}<strong>{taken}</strong>{after}</>}
        {rest && <span className="hm-hero-founding-rest">{rest}</span>}
      </span>
    </a>
  );
}
