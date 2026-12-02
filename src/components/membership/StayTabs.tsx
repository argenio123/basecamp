"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import Money from "./Money";

export type StayOptionCard = {
  id: string;
  name: string;
  /** The price group's title (e.g. "Open-gym-only passes"), so gym-only and coached options read apart. */
  group: string;
  badge: string;
  featured: boolean;
  price: string;
  unit: string;
  /** "Php 650 a day" / "about Php 117 a day", already translated. */
  perDay: string;
  /** Checkout link, or null when the item is not sold online. */
  href: string | null;
  /** Accessible name of the buy link ("Purchase Weekly Pass"). */
  buyLabel: string;
};

export type StayCard = { id: string; label: string; options: StayOptionCard[] };

/**
 * Tabs for the stay picker (StayPicker). Every panel is prerendered; the tabs only toggle `hidden`, so all prices stay
 * in the HTML. Arrow keys, Home and End move between tabs (same pattern and .mb-tab styles as AudienceTabs).
 */
export default function StayTabs({ stays, labels }: { stays: StayCard[]; labels: { tabs: string; buy: string } }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: stays.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + stays.length) % stays.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="mb-stay">
      {stays.length > 1 && (
        <div className="mb-tabs mb-stay-tabs" role="tablist" aria-label={labels.tabs} onKeyDown={onKeyDown} data-reveal data-reveal-delay="short">
          {stays.map((stay, i) => (
            <button key={stay.id} ref={(el) => { tabRefs.current[i] = el; }} id={`mb-stay-tab-${stay.id}`} type="button" role="tab" className="mb-tab"
              aria-selected={i === active} aria-controls={`mb-stay-panel-${stay.id}`} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
              {stay.label}
            </button>
          ))}
        </div>
      )}
      {stays.map((stay, i) => (
        <div key={stay.id} id={`mb-stay-panel-${stay.id}`} className="mb-stay-panel" role={stays.length > 1 ? "tabpanel" : undefined}
          aria-labelledby={stays.length > 1 ? `mb-stay-tab-${stay.id}` : undefined} hidden={i !== active}>
          <ul className="mb-stay-list">
            {stay.options.map((o) => (
              <li key={o.id} className="mb-stay-option" data-featured={o.featured ? "" : undefined}>
                <p className="mb-stay-group">{o.group}</p>
                <h3 className="mb-stay-name">{o.name}</h3>
                {o.badge && <span className="mb-label">{o.badge}</span>}
                <p className="mb-stay-price"><strong><Money value={o.price} /></strong>{o.unit && <span>{o.unit}</span>}</p>
                <p className="mb-stay-perday">{o.perDay}</p>
                {o.href && <Link href={o.href} className="button mb-button-outline mb-stay-buy" aria-label={o.buyLabel}>{labels.buy}</Link>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
