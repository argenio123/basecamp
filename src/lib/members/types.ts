// Client-safe member types.
import { localeFromPath, localizedHref } from "@/i18n/paths";
import type { Locale } from "@/i18n/config";
export type AuthResult = { status: "idle" | "error"; message: string; fieldErrors?: Record<string, string> };
export const INITIAL_AUTH_RESULT: AuthResult = { status: "idle", message: "" };
/** Sign-up: the 18+ and data-storage confirmation (checked in the browser and again in signUp). */
export const AGE_TERMS_ERROR = "Please confirm you're 18 or older and accept to create your account.";

/** Member login / sign-up pages. */
export const MEMBER_LOGIN_PATH = "/account/login";
export const MEMBER_SIGNUP_PATH = "/account/signup";
/** Client-readable hint cookie name (mirrors MEMBER_HINT_COOKIE in token.ts, which is server-only). */
export const MEMBER_HINT = "bc_member";
/** sessionStorage flag set on log-out: the home page then skips the full offer modal and shows only the small prompt. */
export const LOGGED_OUT_KEY = "basecamp:logged-out";

/**
 * "/account/login?next=/contact%3Finterest%3Dyoga". The log-in page opens in the language of `next` ("/ko/account" →
 * "/ko/account/login?next=…"), or in `locale` when given (a page with no translation, such as /pay, keeps the visitor's
 * language when they came from a translated log-in page).
 */
export const loginHref = (next: string, locale: Locale = localeFromPath(next)) => localizedHref(`${MEMBER_LOGIN_PATH}?next=${encodeURIComponent(next)}`, locale);
export const signupHref = (next: string, locale: Locale = localeFromPath(next)) => localizedHref(`${MEMBER_SIGNUP_PATH}?next=${encodeURIComponent(next)}`, locale);
