import { DATE_LOCALE } from "@/i18n/config";
import { getData } from "@/i18n/data";
import { getLocale } from "@/i18n/server";
import "@/styles/camp-plans.css";

/** "07:00" → "7:00 AM" (en-US), "07:00" (ru-RU)…: the plan's 24-hour times in the page's clock format. */
function clock(at: string, locale: string) {
  const [h, m] = at.split(":").map(Number);
  return new Date(2027, 0, 1, h, m).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
}

/**
 * Day-by-day plan for each camp package (4 Dec 2026, src/data/visit.ts CAMP_PLANS): one block per camp with its
 * length and a "Proposed plan" pill, then its days side by side (stacked on phones), each a timed list.
 * Server Component: text in the request locale (getData), times formatted per locale.
 */
export default function CampPlans({ id = "day-by-day" }: { id?: string }) {
  const { CAMP_PLANS: P } = getData("visit");
  const dl = DATE_LOCALE[getLocale()];
  return (
    <section id={id} className="section sd-ev sd-ev-dark cp" aria-labelledby={`${id}-title`}>
      <div className="shell">
        <div className="sd-tt-head" data-reveal>
          <div><p className="sd-tt-eyebrow">{P.eyebrow}</p><h2 id={`${id}-title`}>{P.title}</h2></div>
          <p>{P.intro}</p>
        </div>
        <div className="cp-camps">
          {P.camps.map((camp) => (
            <article key={camp.id} className="cp-camp" aria-labelledby={`${id}-${camp.id}`} data-reveal>
              <header className="cp-head">
                <h3 id={`${id}-${camp.id}`}>{camp.title}</h3>
                <p className="cp-meta"><span>{camp.length}</span><span className="cp-pill">{P.proposed}</span></p>
                {"note" in camp && camp.note && <p className="cp-note">{camp.note}</p>}
              </header>
              <div className="cp-days" data-count={camp.days.length}>
                {camp.days.map((day) => (
                  <div key={day.title} className="cp-day">
                    <h4>{day.title}</h4>
                    <ol>
                      {day.items.map((item) => (
                        <li key={`${item.at}-${item.text}`}>
                          <time dateTime={item.at}>{clock(item.at, dl)}</time>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
