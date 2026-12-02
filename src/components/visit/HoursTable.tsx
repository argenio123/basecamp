import type { FacilityAnchor } from "@/content/constants";
import { getData } from "@/i18n/data";
import { t } from "@/i18n/server";

/**
 * Opening hours per zone with a "planned closures" column (benchmark: Thanyapura /facilities-availability/), on /visit.
 * The structure is in place now; every cell reads "To be announced" until the owner confirms hours and closures.
 * Then fill ZONE_HOURS below (English text; its Filipino goes in src/i18n/fil/phrases/visit-about.ts).
 * Server Component: zone names come from getData("facilities") and the rest through t(), so /fil/visit is Filipino.
 */
const ZONE_HOURS: Partial<Record<FacilityAnchor, { hours?: string; closures?: string }>> = {};

export default function HoursTable({ id = "hours" }: { id?: string }) {
  const { ZONES } = getData("facilities");
  const tba = t("To be announced");
  return (
    <section className="section sd-ev" id={id} aria-labelledby={`${id}-title`}>
      <div className="shell">
        <div className="sd-tt-head sd-tt-head-light" data-reveal>
          <div><p className="sd-tt-eyebrow">{t("Opening hours")}</p><h2 id={`${id}-title`}>{t("When each zone is open.")}</h2></div>
          <p>{t("Each zone keeps its own hours. Hours and planned closures are published here before opening.")}</p>
        </div>
        <div className="vt-table-wrap" data-reveal>
          <table className="vt-table">
            <caption className="sr-only">{t("Opening hours and planned closures by zone")}</caption>
            <thead>
              <tr><th scope="col">{t("Zone")}</th><th scope="col">{t("Hours")}</th><th scope="col">{t("Planned closures")}</th></tr>
            </thead>
            <tbody>
              {ZONES.map((zone) => {
                const row = ZONE_HOURS[zone.anchor];
                return (
                  <tr key={zone.anchor}>
                    <th scope="row">{zone.label}</th>
                    <td data-label={t("Hours")} data-tba={row?.hours ? undefined : ""}>{row?.hours ? t(row.hours) : tba}</td>
                    <td data-label={t("Planned closures")} data-tba={row?.closures ? undefined : ""}>{row?.closures ? t(row.closures) : tba}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
