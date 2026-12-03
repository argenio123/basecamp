"use client";

// "Your data" panel in /account/settings: download a copy (access / portability) and delete the account
// (erasure). Server side: src/app/account/data/route.ts and src/lib/members/privacy-actions.ts.
import Link from "next/link";
import { useActionState, useId, useState } from "react";
import { PRIVACY_PATH } from "@/data/legal";
import { useLocale } from "@/i18n/client";
import { localizedHref } from "@/i18n/paths";
import { accountMessage, ACCOUNT_UI } from "@/i18n/ui-sections/account";
import { deleteAccount, type DeleteAccountResult } from "@/lib/members/privacy-actions";
import "@/styles/privacy-controls.css";

const INITIAL: DeleteAccountResult = { status: "idle", message: "" };

export default function PrivacyControls({ email }: { email: string }) {
  const [state, action, pending] = useActionState(deleteAccount, INITIAL);
  const [confirm, setConfirm] = useState("");
  const id = useId();
  const confirmed = confirm.trim() === "DELETE" || confirm.trim().toLowerCase() === email.toLowerCase();
  const locale = useLocale();
  const ui = ACCOUNT_UI[locale];
  const pr = ui.privacy;
  const err = (k: string) => (state.fieldErrors?.[k] ? accountMessage(ui, state.fieldErrors[k]) : undefined);

  return (
    <section className="ma-settings pc-panel" id="your-data" aria-labelledby="your-data-title">
      <header className="ma-settings-head">
        <div><p>{pr.eyebrow}</p><h2 id="your-data-title">{pr.title}</h2></div>
        <p>{pr.rights} <Link href={localizedHref(`${PRIVACY_PATH}#your-rights`, locale)}>{pr.readPolicy}</Link>.</p>
      </header>

      <div className="ma-setting-row">
        <div className="ma-setting-label"><strong>{pr.download}</strong><span>{pr.json}</span></div>
        <div className="ma-setting-controls">
          <p className="pc-text">{pr.downloadBody}</p>
          {/* A plain link: the route handler checks the session and sends the file as a download. */}
          <a className="ma-save pc-download" href="/account/data" download>{pr.download}</a>
        </div>
      </div>

      <div className="ma-setting-row pc-danger" role="group" aria-labelledby={`${id}-danger`}>
        <div className="ma-setting-label"><strong id={`${id}-danger`}>{pr.delete}</strong><span>{pr.danger}</span></div>
        <div className="ma-setting-controls">
          <div className="pc-text">
            <p>{pr.deleting}</p>
            <ul>{[pr.point1, pr.point2, pr.point3, pr.point4, pr.point5].map((point) => <li key={point}>{point}</li>)}</ul>
          </div>

          <form className="pc-delete-form" action={action}>
            <input type="hidden" name="locale" value={locale} />
            {state.status === "error" && <p className="ma-form-message" data-status="error" role="alert">{accountMessage(ui, state.message)}</p>}
            <label className="ma-field" htmlFor={`${id}-confirm`}>
              <span>{pr.confirm}</span>
              <input
                id={`${id}-confirm`} name="confirm" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="off" spellCheck={false} maxLength={254} required
                aria-invalid={err("confirm") ? true : undefined} aria-describedby={err("confirm") ? `${id}-confirm-err` : `${id}-confirm-hint`}
              />
              {err("confirm") ? <small id={`${id}-confirm-err`} className="ma-field-error">{err("confirm")}</small> : <small id={`${id}-confirm-hint`}>{email}</small>}
            </label>
            <label className="ma-field" htmlFor={`${id}-password`}>
              <span>{pr.password}</span>
              <input
                id={`${id}-password`} name="password" type="password" autoComplete="current-password" maxLength={200} required
                aria-invalid={err("password") ? true : undefined} aria-describedby={err("password") ? `${id}-password-err` : undefined}
              />
              {err("password") && <small id={`${id}-password-err`} className="ma-field-error">{err("password")}</small>}
            </label>
            <button className="pc-delete" type="submit" disabled={pending || !confirmed} aria-disabled={pending || !confirmed}>
              {pending ? pr.deletingNow : pr.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
