"use client";

import { useActionState, useEffect } from "react";
import { updateSystemSettings, type ProfileFormResult } from "@/lib/members/profile-actions";
import type { MemberProfile } from "@/lib/members/profile";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useLocale } from "@/i18n/client";
import { accountMessage, ACCOUNT_UI } from "@/i18n/ui-sections/account";

const INITIAL: ProfileFormResult = { status: "idle", message: "" };

function applyMotion(preference: string) {
  if (preference === "system") document.documentElement.removeAttribute("data-member-motion");
  else document.documentElement.dataset.memberMotion = preference;
  window.localStorage.setItem("bc-member-motion", preference);
}

function Toggle({ name, defaultChecked, label }: { name: string; defaultChecked: boolean; label: string }) {
  return (
    <label className="ma-toggle">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} />
      <span aria-hidden="true"><i /></span>
      <strong>{label}</strong>
    </label>
  );
}

export default function SystemSettingsForm({ profile }: { profile: MemberProfile }) {
  useEffect(() => applyMotion(profile.motionPreference), [profile.motionPreference]);
  const [state, action, pending] = useActionState<ProfileFormResult, FormData>(async (previous, form) => {
    const result = await updateSystemSettings(previous, form);
    if (result.status === "success") applyMotion(String(form.get("motionPreference") ?? "system"));
    return result;
  }, INITIAL);
  const ui = ACCOUNT_UI[useLocale()];
  const sy = ui.system, o = ui.options;
  const fe = (k: string) => (state.fieldErrors?.[k] ? accountMessage(ui, state.fieldErrors[k]) : undefined);

  return (
    <section className="ma-settings ma-system-settings" aria-labelledby="system-settings-title">
      <header className="ma-settings-head">
        <div><p>{sy.formEyebrow}</p><h2 id="system-settings-title">{sy.formTitle}</h2></div>
      </header>

      {/* Language (3 Dec 2026): the same choice as the header globe menu. The URL is the language, so picking one
          reloads these settings in it; nothing is saved to the profile. */}
      <div className="ma-setting-row ma-language-row" id="language">
        <div className="ma-setting-label"><strong>{sy.language}</strong><span>{sy.languageHint}</span></div>
        <div className="ma-setting-controls"><LanguageSwitcher className="ma-language" variant="list" /></div>
      </div>

      <form className="ma-settings-form" action={action}>
        {state.status !== "idle" && <p className="ma-form-message" data-status={state.status} role={state.status === "error" ? "alert" : "status"}>{accountMessage(ui, state.message)}</p>}

        <div className="ma-setting-row" id="notifications">
          <div className="ma-setting-label"><strong>{sy.reminders}</strong></div>
          <div className="ma-setting-controls"><Toggle name="bookingReminders" defaultChecked={profile.bookingReminders} label={sy.sendReminders} /></div>
        </div>

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{sy.timing}</strong></div>
          <div className="ma-setting-controls"><label className="ma-field"><span>{sy.notify}</span><select name="reminderWindow" defaultValue={profile.reminderWindow} aria-invalid={state.fieldErrors?.reminderWindow ? true : undefined}>{Object.entries(o.reminder).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>{fe("reminderWindow") && <small className="ma-field-error">{fe("reminderWindow")}</small>}</label></div>
        </div>

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{sy.weekly}</strong></div>
          <div className="ma-setting-controls"><Toggle name="scheduleDigest" defaultChecked={profile.scheduleDigest} label={sy.sendWeekly} /></div>
        </div>

        <div className="ma-setting-row">
          <div className="ma-setting-label"><strong>{sy.updates}</strong></div>
          <div className="ma-setting-controls"><Toggle name="productUpdates" defaultChecked={profile.productUpdates} label={sy.sendUpdates} /></div>
        </div>

        <div className="ma-setting-row" id="accessibility">
          <div className="ma-setting-label"><strong>{sy.motion}</strong></div>
          <div className="ma-setting-controls"><label className="ma-field"><span>{sy.motionField}</span><select name="motionPreference" defaultValue={profile.motionPreference} aria-invalid={state.fieldErrors?.motionPreference ? true : undefined}>{Object.entries(o.motion).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>{fe("motionPreference") && <small className="ma-field-error">{fe("motionPreference")}</small>}</label></div>
        </div>

        <footer className="ma-settings-save"><button className="ma-save" type="submit" disabled={pending}>{pending ? ui.profile.saving : sy.save}</button></footer>
      </form>
    </section>
  );
}
