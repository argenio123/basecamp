"use client";

import { useActionState } from "react";
import { updateAccountSettings, type ProfileFormResult } from "@/lib/members/profile-actions";
import type { MemberProfile } from "@/lib/members/profile";
import { useLocale } from "@/i18n/client";
import { accountMessage, ACCOUNT_UI } from "@/i18n/ui-sections/account";

const INITIAL: ProfileFormResult = { status: "idle", message: "" };

function ErrorText({ id, message }: { id: string; message?: string }) {
  return message ? <small id={id} className="ma-field-error">{message}</small> : null;
}

export default function AccountForms({ email, profile }: { email: string; profile: MemberProfile }) {
  const [state, action, pending] = useActionState(updateAccountSettings, INITIAL);
  const ui = ACCOUNT_UI[useLocale()];
  const p = ui.profile, o = ui.options;
  const fe = (k: string) => (state.fieldErrors?.[k] ? accountMessage(ui, state.fieldErrors[k]) : undefined);

  return (
    <section className="ma-settings" id="account-profile" aria-labelledby="account-settings-title">
      <header className="ma-settings-head">
        <div>
          <p>{p.formEyebrow}</p>
          <h2 id="account-settings-title">{p.formTitle}</h2>
        </div>
      </header>

      <form className="ma-settings-form" action={action}>
        {state.status !== "idle" && <p className="ma-form-message" data-status={state.status} role={state.status === "error" ? "alert" : "status"}>{accountMessage(ui, state.message)}</p>}

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{p.name}</strong></div>
          <div className="ma-setting-controls ma-setting-controls--two">
            <label className="ma-field"><span>{p.firstName}</span><input name="firstName" defaultValue={profile.firstName} autoComplete="given-name" maxLength={80} required aria-invalid={state.fieldErrors?.firstName ? true : undefined} /><ErrorText id="ma-first-error" message={fe("firstName")} /></label>
            <label className="ma-field"><span>{p.lastName}</span><input name="lastName" defaultValue={profile.lastName} autoComplete="family-name" maxLength={80} aria-invalid={state.fieldErrors?.lastName ? true : undefined} /><ErrorText id="ma-last-error" message={fe("lastName")} /></label>
          </div>
        </div>

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{p.contact}</strong></div>
          <div className="ma-setting-controls ma-setting-controls--two">
            <label className="ma-field"><span>{p.email}</span><input value={email} readOnly aria-readonly="true" /></label>
            <label className="ma-field"><span>{p.mobile}</span><input name="phone" type="tel" defaultValue={profile.phone} autoComplete="tel" maxLength={40} placeholder="0918 905 1234" aria-invalid={state.fieldErrors?.phone ? true : undefined} /><ErrorText id="ma-phone-error" message={fe("phone")} /></label>
          </div>
        </div>

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{p.goal}</strong></div>
          <div className="ma-setting-controls">
            <label className="ma-field"><span>{p.focusField}</span><select name="goal" defaultValue={profile.goal} required aria-invalid={state.fieldErrors?.goal ? true : undefined}><option value="" disabled>{p.selectGoal}</option>{Object.entries(o.goal).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><ErrorText id="ma-goal-error" message={fe("goal")} /></label>
          </div>
        </div>

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{p.experience}</strong></div>
          <div className="ma-setting-controls">
            <label className="ma-field"><span>{p.level}</span><select name="experience" defaultValue={profile.experience} required aria-invalid={state.fieldErrors?.experience ? true : undefined}><option value="" disabled>{p.selectExperience}</option>{Object.entries(o.experience).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><ErrorText id="ma-experience-error" message={fe("experience")} /></label>
          </div>
        </div>

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{p.schedule}</strong></div>
          <div className="ma-setting-controls ma-setting-controls--two">
            <label className="ma-field"><span>{p.trainingTime}</span><select name="preferredTime" defaultValue={profile.preferredTime} required aria-invalid={state.fieldErrors?.preferredTime ? true : undefined}><option value="" disabled>{p.selectTime}</option>{Object.entries(o.time).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><ErrorText id="ma-time-error" message={fe("preferredTime")} /></label>
            <label className="ma-field"><span>{p.contactBy}</span><select name="contactPreference" defaultValue={profile.contactPreference} required aria-invalid={state.fieldErrors?.contactPreference ? true : undefined}>{Object.entries(o.contact).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><ErrorText id="ma-contact-error" message={fe("contactPreference")} /></label>
          </div>
        </div>

        <footer className="ma-settings-save"><button className="ma-save" type="submit" disabled={pending}>{pending ? p.saving : p.save}</button></footer>
      </form>
    </section>
  );
}
