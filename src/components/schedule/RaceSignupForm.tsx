"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useState } from "react";
import { FieldError, fieldA11y, submitWithoutReset } from "@/components/forms/FormStatus";
import PrivacyNote from "@/components/ui/PrivacyNote";
import { useLocale } from "@/i18n/client";
import { DATE_LOCALE } from "@/i18n/config";
import { localizedHref } from "@/i18n/paths";
import { fmt } from "@/i18n/ui";
import { RACE_UI } from "@/i18n/ui-sections/races";
import { trackLead } from "@/lib/analytics";
import { submitLead } from "@/lib/leads/actions";
import { INITIAL_LEAD_RESULT } from "@/lib/leads/types";
import "@/styles/join-flow.css";

type Props = {
  slug: string;
  /** English title: the request reaches staff in English whatever the page language. */
  titleEn: string;
  dates: string[];
  /** 24-hour start ("07:00"), for the preferred-time bucket staff see. */
  start: string;
  team?: { min: number; max: number };
};

/** "Sat 27 March 2027" in the page's language for a YYYY-MM-DD date. */
const dayLabel = (iso: string, locale: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "long", year: "numeric" });
};

/**
 * Race sign-up (4 Dec 2026): saved as a booking lead with service "event" (admin inbox, CSV, member history), the
 * race date as the preferred date and the team size as the party size. The message lines are composed in English for
 * staff. No payment: members enter free and non-members pay the day pass on the day (proposed).
 */
export default function RaceSignupForm(props: Props) {
  const [formKey, setFormKey] = useState(0);
  // "Sign up someone else" remounts the form with a fresh result.
  return <RaceSignup key={formKey} {...props} onReset={() => setFormKey((k) => k + 1)} />;
}

function RaceSignup({ slug, titleEn, dates, start, team, onReset }: Props & { onReset: () => void }) {
  const locale = useLocale();
  const ui = RACE_UI[locale].form;
  const [state, formAction, pending] = useActionState(submitLead, INITIAL_LEAD_RESULT);
  const [date, setDate] = useState(dates[0] ?? "");
  const [member, setMember] = useState<"member" | "not-member">("not-member");
  const [teamName, setTeamName] = useState("");
  const [teamSize, setTeamSize] = useState(team ? team.min : 1);
  const [notes, setNotes] = useState("");
  const id = useId();

  useEffect(() => {
    if (state.status === "success") trackLead("booking");
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="jf jf-done" role="status">
        <span className="jf-done-mark" aria-hidden="true">✓</span>
        <h2>{ui.doneTitle}</h2>
        <p>{ui.doneBody}</p>
        <div className="jf-done-actions">
          <Link href={localizedHref("/schedule/events", locale)} className="jf-start">{RACE_UI[locale].page.allEvents}</Link>
          <button type="button" className="jf-back" onClick={onReset}>{ui.doneAgain}</button>
        </div>
      </div>
    );
  }

  const hour = Number(start.slice(0, 2));
  const preferredTime = hour < 11 ? "Early morning" : hour < 16 ? "Midday" : "Evening";
  const message = [
    `Race sign-up: ${titleEn}`,
    `Date: ${date}`,
    `Membership: ${member === "member" ? "member (free entry)" : "not a member (day pass)"}`,
    ...(team ? [`Team: ${teamName.trim() || "(no name yet)"} · ${teamSize} athletes`] : []),
    ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
  ].join("\n");

  return (
    <form className="jf rc-form" action={formAction} onSubmit={submitWithoutReset(formAction)} noValidate aria-busy={pending || undefined}>
      <input type="hidden" name="kind" value="booking" />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="source" value={`/schedule/events/${slug}`} />
      <input type="hidden" name="service" value="event" />
      <input type="hidden" name="item" value={titleEn} />
      <input type="hidden" name="preferredDate" value={date} />
      <input type="hidden" name="preferredTime" value={preferredTime} />
      <input type="hidden" name="partySize" value={team ? teamSize : 1} />
      <input type="hidden" name="interests" value="events" />
      <input type="hidden" name="message" value={message} />
      <div className="ui-hp" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && state.message && <p className="jf-error" role="alert">{state.message}</p>}

      <div className="jf-fields">
        {dates.length > 1 && (
          <label className="jf-field" htmlFor={`${id}-date`}><span className="jf-label">{ui.whichDate}</span>
            <select id={`${id}-date`} value={date} onChange={(e) => setDate(e.target.value)}>
              {dates.map((d) => <option key={d} value={d}>{dayLabel(d, DATE_LOCALE[locale])}</option>)}
            </select>
          </label>
        )}
        <fieldset className="jf-field rc-choice">
          <legend className="jf-label">{ui.membership}</legend>
          {(["member", "not-member"] as const).map((v) => (
            <label key={v} className="jf-tick">
              <input type="radio" name="rc-member" value={v} checked={member === v} onChange={() => setMember(v)} />
              <span>{v === "member" ? ui.member : ui.notMember}</span>
            </label>
          ))}
        </fieldset>
        {team && (
          <>
            <label className="jf-field" htmlFor={`${id}-team`}><span className="jf-label">{ui.teamName} <small>{ui.optional}</small></span>
              <input id={`${id}-team`} value={teamName} onChange={(e) => setTeamName(e.target.value)} maxLength={60} />
            </label>
            <label className="jf-field" htmlFor={`${id}-size`}><span className="jf-label">{ui.teamSize}</span>
              <select id={`${id}-size`} value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))}>
                {Array.from({ length: team.max - team.min + 1 }, (_, i) => team.min + i).map((n) => <option key={n} value={n}>{fmt(ui.athletes, { n })}</option>)}
              </select>
            </label>
          </>
        )}
        <label className="jf-field" htmlFor={`${id}-first`}><span className="jf-label">{ui.firstName}</span>
          <input id={`${id}-first`} name="firstName" autoComplete="given-name" required maxLength={80} {...fieldA11y(state, `${id}-first`, "firstName")} />
          <FieldError id={`${id}-first`} state={state} name="firstName" />
        </label>
        <label className="jf-field" htmlFor={`${id}-last`}><span className="jf-label">{ui.lastName}</span>
          <input id={`${id}-last`} name="lastName" autoComplete="family-name" maxLength={80} {...fieldA11y(state, `${id}-last`, "lastName")} />
          <FieldError id={`${id}-last`} state={state} name="lastName" />
        </label>
        <label className="jf-field" htmlFor={`${id}-email`}><span className="jf-label">{ui.emailLabel}</span>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} {...fieldA11y(state, `${id}-email`, "email")} />
          <FieldError id={`${id}-email`} state={state} name="email" />
        </label>
        <label className="jf-field" htmlFor={`${id}-phone`}><span className="jf-label">{ui.phone}</span>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={30} {...fieldA11y(state, `${id}-phone`, "phone")} />
          <FieldError id={`${id}-phone`} state={state} name="phone" />
        </label>
        <label className="jf-field jf-field--wide" htmlFor={`${id}-notes`}><span className="jf-label">{ui.notes} <small>{ui.optional}</small></span>
          <textarea id={`${id}-notes`} rows={3} maxLength={1500} placeholder={ui.notesPlaceholder} value={notes} onChange={(e) => setNotes(e.target.value)} {...fieldA11y(state, `${id}-notes`, "message")} />
          <FieldError id={`${id}-notes`} state={state} name="message" />
        </label>
      </div>
      <label className="jf-check" htmlFor={`${id}-consent`}>
        <input id={`${id}-consent`} name="consent" type="checkbox" required {...fieldA11y(state, `${id}-consent`, "consent")} />
        <span>{ui.consent}</span>
      </label>
      <FieldError id={`${id}-consent`} state={state} name="consent" />
      <div className="rc-submit">
        <button type="submit" className="jf-start" disabled={pending}>{pending ? ui.sending : ui.submit}</button>
      </div>
      <PrivacyNote />
    </form>
  );
}
