import { Suspense } from "react";
import { getLocale } from "@/i18n/server";
import { AUTH_UI } from "@/i18n/ui-sections/auth";
import AuthTabs from "./AuthTabs";
import MemberAuthForm from "./MemberAuthForm";

/** The white card for one page: Log in / Sign up tabs, heading, and the form. The form reads ?next= on the client. */
export default function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const login = mode === "login";
  const ui = AUTH_UI[getLocale()].card;
  return (
    <div className="mb-auth-card" key={mode}>
      <Suspense fallback={null}><AuthTabs mode={mode} /></Suspense>
      <h2>{login ? ui.welcome : ui.join}</h2>
      <p className="mb-auth-sub">{login ? ui.loginSub : ui.signupSub}</p>
      <Suspense fallback={<p className="mb-auth-loading">{ui.loading}</p>}>
        <MemberAuthForm mode={mode} />
      </Suspense>
    </div>
  );
}
