"use client";

import { useBasePath, useLocale } from "@/i18n/client";
import { AUTH_UI } from "@/i18n/ui-sections/auth";
import { MEMBER_SIGNUP_PATH } from "@/lib/members/types";

/** Small label above the headline; follows the current page because the shared frame stays mounted. */
export default function AuthEyebrow() {
  const signup = useBasePath() === MEMBER_SIGNUP_PATH;
  const ui = AUTH_UI[useLocale()].shell;
  return <p className="mb-auth-eyebrow">{signup ? ui.eyebrowSignup : ui.eyebrowLogin}</p>;
}
