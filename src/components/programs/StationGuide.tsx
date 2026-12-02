import Link from "next/link";
import type { WorkoutType } from "@/data/workout-types";
import { localHref, t } from "@/i18n/server";

const pad = (i: number) => String(i + 1).padStart(2, "0");

/**
 * /classes "Station classes at a glance": one row per station class with its format, planned length, level and
 * intensity (src/data/workout-types.ts, translated in fil/data/workout-types.ts). On phones each row becomes a card.
 * Styles: pr-guide-* in src/styles/programs.css, on the shared sd-ev / sd-tt-head section and heading.
 */
export default function StationGuide({ stations }: { stations: readonly WorkoutType[] }) {
  if (stations.length === 0) return null;
  const cols = { format: t("Format"), duration: t("Length"), level: t("Level"), intensity: t("Intensity") };
  return (
    <section id="station-guide" className="section sd-ev sd-ev-band" aria-labelledby="station-guide-title">
      <div className="shell">
        <div className="sd-tt-head sd-tt-head-light" data-reveal>
          <div><p className="sd-tt-eyebrow">{t("Station classes at a glance")}</p><h2 id="station-guide-title">{t("Pick your station.")}</h2></div>
          <p>{t("Station classes are planned; final formats, coaches, loads and times are TBC. Listed intensity is Moderate → High or High.")}</p>
        </div>
        <div className="pr-guide-table-wrap" data-reveal>
          <table className="pr-guide-table">
            <caption>{t("Lengths are planned; the final length of each class is shown before booking opens.")}</caption>
            <thead>
              <tr><th scope="col">{t("Station")}</th><th scope="col">{cols.format}</th><th scope="col">{cols.duration}</th><th scope="col">{cols.level}</th><th scope="col">{cols.intensity}</th></tr>
            </thead>
            <tbody>
              {stations.map((s, i) => (
                <tr key={s.slug}>
                  <th scope="row"><span className="pr-guide-num">{pad(i)}</span><Link href={localHref(`/classes/styles/${s.slug}`)}>{s.title}</Link></th>
                  <td data-label={cols.format}>{s.format}</td>
                  <td data-label={cols.duration}>{s.duration}</td>
                  <td data-label={cols.level}>{s.level}</td>
                  <td data-label={cols.intensity}>{s.intensity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
