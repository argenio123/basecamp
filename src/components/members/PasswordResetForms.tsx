"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useId } from "react";
import { useLocale } from "@/i18n/client";
import { localizedHref } from "@/i18n/paths";
import { fmt } from "@/i18n/ui";
import { AUTH_UI, authMessage } from "@/i18n/ui-sections/auth";
import { requestPasswordReset, resetPassword, type ResetRequestResult } from "@/lib/members/reset-actions";
import { INITIAL_AUTH_RESULT, loginHref } from "@/lib/members/types";
import { Field } from "./MemberAuthForm";

const EXPIRED = "This link has expired or was already used. Ask for a new one.";
const INITIAL_REQUEST: ResetRequestResult = { status: "idle", message: "" };

/** ?next= from the URL, kept through the reset so the member lands where they were going. */
function useNext() {
  return useSearchParams().get("next") ?? "";
}

/** /account/forgot-password: the member's email, then "Check your email" (the same answer whether or not the account exists). */
export function ForgotPasswordForm() {
  const locale = useLocale();
  const t = AUTH_UI[locale];
  const r = t.reset;
  const next = useNext();
  const [state, action, pending] = useActionState(requestPasswordReset, INITIAL_REQUEST);
  const id = useId();
  const back = loginHref(next || localizedHref("/account", locale), locale);

  if (state.sentTo) {
    return (
      <div className="mb-auth-reset" role="status">
        <h2>{r.sentTitle}</h2>
        <p className="mb-auth-sub">{fmt(r.sentBody, { email: state.sentTo })}</p>
        <p className="mb-auth-sub">{r.sentSpam}</p>
        {state.devLink && (
          <p className="mb-auth-dev">{r.devNote} <a href={state.devLink}>{state.devLink}</a></p>
        )}
        <p className="mb-auth-switch"><Link href={back}>{r.backToLogin}</Link></p>
      </div>
    );
  }

  return (
    <form className="mb-auth-form mb-auth-reset" action={action} noValidate>
      <h2>{r.forgotTitle}</h2>
      <p className="mb-auth-sub">{r.forgotSub}</p>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="next" value={next} />
      {state.status === "error" && state.message && <p className="mb-auth-status" role="alert">{authMessage(t, state.message)}</p>}
      <Field id={`${id}-email`} ui={t.form} label={t.form.email} name="email" type="email" autoComplete="email" required maxLength={254}
        error={state.fieldErrors?.email ? authMessage(t, state.fieldErrors.email) : undefined} />
      <button type="submit" className="mb-auth-submit" disabled={pending} aria-disabled={pending}>{pending ? t.form.wait : r.send}</button>
      <p className="mb-auth-switch"><Link href={back}>{r.backToLogin}</Link></p>
    </form>
  );
}

/** /account/reset-password?token=…: a new password (twice); on success the member is logged in and redirected. */
export function ResetPasswordForm() {
  const locale = useLocale();
  const t = AUTH_UI[locale];
  const r = t.reset;
  const params = useSearchParams();
  const token = params.get("token") ?? "";
  const next = params.get("next") ?? "";
  const [state, action, pending] = useActionState(resetPassword, INITIAL_AUTH_RESULT);
  const id = useId();
  const again = `${localizedHref("/account/forgot-password", locale)}${next ? `?next=${encodeURIComponent(next)}` : ""}`;
  const err = (k: string) => (state.fieldErrors?.[k] ? authMessage(t, state.fieldErrors[k]) : undefined);

  if (!token || state.message === EXPIRED) {
    return (
      <div className="mb-auth-reset" role={token ? "alert" : undefined}>
        <h2>{r.invalidTitle}</h2>
        <p className="mb-auth-sub">{r.invalidBody}</p>
        <Link className="mb-auth-submit mb-auth-submit-link" href={again}>{r.again}</Link>
        <p className="mb-auth-switch"><Link href={loginHref(next || localizedHref("/account", locale), locale)}>{r.backToLogin}</Link></p>
      </div>
    );
  }

  return (
    <form className="mb-auth-form mb-auth-reset" action={action} noValidate>
      <h2>{r.resetTitle}</h2>
      <p className="mb-auth-sub">{r.resetSub}</p>
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="next" value={next} />
      {state.status === "error" && state.message && <p className="mb-auth-status" role="alert">{authMessage(t, state.message)}</p>}
      <Field id={`${id}-password`} ui={t.form} label={t.form.newPassword} name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={200} error={err("password")} />
      <Field id={`${id}-confirm`} ui={t.form} label={t.form.confirm} name="confirm" type="password" autoComplete="new-password" required maxLength={200} error={err("confirm")} />
      <button type="submit" className="mb-auth-submit" disabled={pending} aria-disabled={pending}>{pending ? t.form.wait : r.save}</button>
    </form>
  );
}
