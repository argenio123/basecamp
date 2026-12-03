"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/i18n/client";
import { localizedHref } from "@/i18n/paths";
import { AUTH_UI } from "@/i18n/ui-sections/auth";
import { loginHref, signupHref } from "@/lib/members/types";

/** Log in / Sign up switch at the top of the member card; keeps ?next= and the page's language. */
export default function AuthTabs({ mode }: { mode: "login" | "signup" }) {
  const locale = useLocale();
  const ui = AUTH_UI[locale].card;
  const next = useSearchParams().get("next") ?? localizedHref("/account", locale);
  return (
    <nav className="mb-auth-tabs" aria-label={ui.tabsAria}>
      <Link href={loginHref(next, locale)} aria-current={mode === "login" ? "page" : undefined} replace>{ui.login}</Link>
      <Link href={signupHref(next, locale)} aria-current={mode === "signup" ? "page" : undefined} replace>{ui.signup}</Link>
    </nav>
  );
}
