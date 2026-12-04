"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useId, useState } from "react";
import { useLocale } from "@/i18n/client";
import { localizedHref } from "@/i18n/paths";
import { AUTH_UI, authMessage, type AuthUi } from "@/i18n/ui-sections/auth";
import { logIn, signUp } from "@/lib/members/actions";
import { AGE_TERMS_ERROR, INITIAL_AUTH_RESULT, loginHref, signupHref, type AuthResult } from "@/lib/members/types";

/** Labelled field: a small caps label above an outlined box. Password fields get an eye icon to show / hide it. */
export function Field({ id, label, error, ui, type = "text", ...input }: { id: string; label: string; error?: string; ui: AuthUi["form"] } & React.InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div className={`mb-auth-field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} type={isPassword && show ? "text" : type} placeholder=" " aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} {...input} />
      {isPassword && (
        <button type="button" className="mb-auth-eye" onClick={() => setShow((s) => !s)} aria-pressed={show} aria-controls={id} aria-label={show ? ui.hidePassword : ui.showPassword} title={show ? ui.hidePassword : ui.showPassword}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
            {show && <path d="M3 3l18 18" />}
          </svg>
        </button>
      )}
      {error && <small id={`${id}-err`} className="mb-auth-error">{error}</small>}
    </div>
  );
}

/** Member log-in or sign-up form; returns to ?next= (same-site paths only, checked on the server). */
export default function MemberAuthForm({ mode }: { mode: "login" | "signup" }) {
  const params = useSearchParams();
  const locale = useLocale();
  const t = AUTH_UI[locale];
  const f = t.form;
  const next = params.get("next") ?? localizedHref("/account", locale);
  // React resets the form after each submit; keep what was typed (never passwords) so a failed attempt only
  // asks for the password again, like Facebook / Gmail.
  const [kept, setKept] = useState<Record<string, string>>({});
  const [state, action, pending] = useActionState<AuthResult & { n?: number }, FormData>(async (prev, fd) => {
    const keep: Record<string, string> = {};
    for (const k of ["email", "firstName", "lastName", "phone"]) keep[k] = String(fd.get(k) ?? "");
    setKept(keep);
    // Checked here first so the visitor gets the message without a round trip; signUp checks it again.
    if (mode === "signup" && fd.get("terms") !== "on") {
      return { status: "error", message: "Please check the highlighted fields.", fieldErrors: { terms: AGE_TERMS_ERROR }, n: (prev.n ?? 0) + 1 };
    }
    const result = await (mode === "login" ? logIn : signUp)(prev, fd);
    return { ...result, n: (prev.n ?? 0) + 1 };
  }, INITIAL_AUTH_RESULT);
  const id = useId();
  // Messages come from the server in English; show them in the page's language.
  const err = (k: string) => { const e = state.fieldErrors?.[k]; return e ? authMessage(t, e) : undefined; };
  const login = mode === "login";

  return (
    <form key={state.n ?? 0} className="mb-auth-form" action={action} noValidate>
      <input type="hidden" name="next" value={next} />
      {state.status === "error" && state.message && <p className="mb-auth-status" role="alert">{authMessage(t, state.message)}</p>}
      {!login && (
        <div className="mb-auth-row">
          <Field id={`${id}-first`} ui={f} label={f.firstName} name="firstName" defaultValue={kept.firstName} autoComplete="given-name" required maxLength={80} error={err("firstName")} />
          <Field id={`${id}-last`} ui={f} label={f.lastName} name="lastName" defaultValue={kept.lastName} autoComplete="family-name" maxLength={80} error={err("lastName")} />
        </div>
      )}
      <Field id={`${id}-email`} ui={f} label={f.email} name="email" type="email" defaultValue={kept.email} autoComplete="email" required maxLength={254} error={err("email")} />
      {!login && <Field id={`${id}-phone`} ui={f} label={f.phone} name="phone" type="tel" defaultValue={kept.phone} autoComplete="tel" maxLength={40} error={err("phone")} />}
      <Field id={`${id}-password`} ui={f} label={login ? f.password : f.newPassword} name="password" type="password" autoComplete={login ? "current-password" : "new-password"} required minLength={login ? undefined : 8} maxLength={200} error={err("password")} />
      {!login && <Field id={`${id}-confirm`} ui={f} label={f.confirm} name="confirm" type="password" autoComplete="new-password" required maxLength={200} error={err("confirm")} />}
      {!login && (
        <label className="mb-auth-check" htmlFor={`${id}-terms`}>
          <input id={`${id}-terms`} name="terms" type="checkbox" required aria-invalid={err("terms") ? true : undefined} aria-describedby={err("terms") ? `${id}-terms-err` : undefined} />
          <span>{f.terms}</span>
          {err("terms") && <small id={`${id}-terms-err`} className="mb-auth-error">{err("terms")}</small>}
        </label>
      )}
      <button type="submit" className="mb-auth-submit" disabled={pending} aria-disabled={pending}>
        {pending ? f.wait : login ? t.card.login : t.card.signup}
      </button>
      {login && (
        // Self-service reset by email (4 Dec 2026), in the page's language; keeps ?next= for after the reset.
        <Link className="mb-auth-forgot" href={`${localizedHref("/account/forgot-password", locale)}?next=${encodeURIComponent(next)}`}>{f.forgot}</Link>
      )}
      <p className="mb-auth-switch">
        {login ? f.newHere : f.haveAccount}{" "}
        <Link href={login ? signupHref(next, locale) : loginHref(next, locale)} replace>{login ? f.create : t.card.login}</Link>
      </p>
    </form>
  );
}
