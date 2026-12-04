"use client";

import { useBasePath, useLocale } from "@/i18n/client";
import { AUTH_UI } from "@/i18n/ui-sections/auth";
import { MEMBER_SIGNUP_PATH } from "@/lib/members/types";

const RESET_PATHS = ["/account/forgot-password", "/account/reset-password"];

/** Small label above the headline; follows the current page because the shared frame stays mounted. */
export default function AuthEyebrow() {
  const path = useBasePath();
  const t = AUTH_UI[useLocale()];
  const label = path === MEMBER_SIGNUP_PATH ? t.shell.eyebrowSignup : RESET_PATHS.includes(path) ? t.reset.eyebrow : t.shell.eyebrowLogin;
  return <p className="mb-auth-eyebrow">{label}</p>;
}
