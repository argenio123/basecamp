"use server";
// Self-service password reset (4 Dec 2026). Docs: 03-api-reference/01-directives/use-server.md, 02-guides/forms.md.
//
// 1. requestPasswordReset: the member enters their email; if an account exists, a signed link (token.ts
//    signResetToken: 1 hour, single use) is emailed (lib/email/send.ts). The answer is the same either way, so the
//    form cannot be used to find out who has an account.
// 2. resetPassword: the link's page posts the token and the new password; the password is saved and the member is
//    logged in. Messages are returned in English and shown in the page's language (AUTH_UI messages).
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/paths";
import { fmt } from "@/i18n/ui";
import { AUTH_UI } from "@/i18n/ui-sections/auth";
import { escapeHtml, sendEmail } from "@/lib/email/send";
import { clientIp } from "@/lib/rateLimit";
import { createSharedLimiter } from "@/lib/sharedLimiter";
import { StorageUnavailableError } from "@/lib/storage/driver";
import { setMemberCookies } from "./session";
import { findMemberByEmail, findMemberById, isDemoMember, updateMemberPassword } from "./store";
import { membersConfigured, passwordFingerprint, safeNext, signResetToken, verifyResetToken } from "./token";
import type { AuthResult } from "./types";

/** The request step's result: on success, the email it was sent to and, in development without email, the link. */
export type ResetRequestResult = AuthResult & { sentTo?: string; devLink?: string };

// 5 reset emails per 30 minutes per client IP (shared via Redis when available).
const requestLimiter = createSharedLimiter({ name: "member-reset-request", windowMs: 30 * 60_000, perKey: 5, global: 500 });
const resetLimiter = createSharedLimiter({ name: "member-reset", windowMs: 10 * 60_000, perKey: 10, global: 300 });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (f: FormData, k: string) => (typeof f.get(k) === "string" ? (f.get(k) as string) : "");
const UNAVAILABLE = "Password reset by email isn't available right now. Please email basecampcamsur@gmail.com.";
const EXPIRED = "This link has expired or was already used. Ask for a new one.";

const localeOf = (f: FormData): Locale => {
  const v = text(f, "locale");
  return (LOCALES as readonly string[]).includes(v) ? (v as Locale) : DEFAULT_LOCALE;
};

async function siteOrigin(): Promise<string> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (configured) return configured;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export async function requestPasswordReset(_prev: ResetRequestResult, formData: FormData): Promise<ResetRequestResult> {
  if (!membersConfigured()) return { status: "error", message: UNAVAILABLE };
  if (await requestLimiter.take(clientIp(await headers()))) return { status: "error", message: "Too many attempts. Please try again in a few minutes." };
  const email = text(formData, "email").trim();
  if (!EMAIL.test(email) || email.length > 254) return { status: "error", message: "Please check the highlighted fields.", fieldErrors: { email: "Enter a valid email address." } };
  const locale = localeOf(formData);

  let member;
  try {
    member = await findMemberByEmail(email);
  } catch {
    return { status: "error", message: UNAVAILABLE };
  }
  // The local demo login lives in env vars and has no password to change; treated like an unknown email.
  if (!member || isDemoMember(member.id)) return { status: "idle", message: "", sentTo: email };

  const token = signResetToken(member.id, member.passwordHash, Date.now());
  const next = safeNext(formData.get("next"), "");
  const query = new URLSearchParams({ token, ...(next ? { next } : {}) });
  const link = `${await siteOrigin()}${localizedHref("/account/reset-password", locale)}?${query.toString()}`;
  const r = AUTH_UI[locale].reset;
  const hi = fmt(r.emailHi, { name: member.firstName || "BaseCamp member" });
  const result = await sendEmail({
    to: member.email,
    subject: r.emailSubject,
    text: `${hi}\n\n${r.emailIntro}\n\n${r.emailAction}: ${link}\n\n${r.emailExpiry}\n${r.emailIgnore}\n\nBaseCamp CamSur`,
    html: `<p>${escapeHtml(hi)}</p><p>${escapeHtml(r.emailIntro)}</p>`
      + `<p><a href="${escapeHtml(link)}" style="display:inline-block;padding:12px 20px;background:#c6f432;color:#151713;font-weight:700;text-decoration:none;border-radius:999px">${escapeHtml(r.emailAction)}</a></p>`
      + `<p>${escapeHtml(r.emailExpiry)}<br>${escapeHtml(r.emailIgnore)}</p><p>BaseCamp CamSur</p>`,
  });
  if (result.status === "unconfigured") return { status: "error", message: UNAVAILABLE };
  if (result.status === "failed") return { status: "error", message: "We couldn't send the email just now. Please try again." };
  return { status: "idle", message: "", sentTo: email, ...(result.status === "dev" ? { devLink: link } : {}) };
}

export async function resetPassword(_prev: AuthResult, formData: FormData): Promise<AuthResult> {
  if (!membersConfigured()) return { status: "error", message: UNAVAILABLE };
  if (await resetLimiter.take(clientIp(await headers()))) return { status: "error", message: "Too many attempts. Please try again in a few minutes." };
  const claim = verifyResetToken(text(formData, "token"), Date.now());
  if (!claim) return { status: "error", message: EXPIRED };
  const password = text(formData, "password");
  const confirm = text(formData, "confirm");
  const fieldErrors: Record<string, string> = {};
  if (password.length < 8 || password.length > 200) fieldErrors.password = "Use at least 8 characters.";
  if (confirm !== password) fieldErrors.confirm = "Passwords don't match.";
  if (Object.keys(fieldErrors).length) return { status: "error", message: "Please check the highlighted fields.", fieldErrors };

  try {
    const member = await findMemberById(claim.memberId);
    // The fingerprint no longer matches once the password has changed: the link was already used.
    if (!member || isDemoMember(member.id) || passwordFingerprint(member.passwordHash) !== claim.fp) return { status: "error", message: EXPIRED };
    if (!(await updateMemberPassword(member, password))) return { status: "error", message: EXPIRED };
  } catch (e) {
    return { status: "error", message: e instanceof StorageUnavailableError ? UNAVAILABLE : "We couldn't save your new password just now. Please try again." };
  }
  await setMemberCookies(claim.memberId);
  redirect(safeNext(formData.get("next"), localizedHref("/account", localeOf(formData))));
}
