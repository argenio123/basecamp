import type { Metadata } from "next";
import { Suspense } from "react";
import { ForgotPasswordForm } from "@/components/members/PasswordResetForms";
import { getLocale } from "@/i18n/server";
import { AUTH_UI } from "@/i18n/ui-sections/auth";

// Self-service password reset, step 1 (4 Dec 2026): ask for a link by email. Shares the log-in frame ((auth) layout).
export function generateMetadata(): Metadata {
  return { ...AUTH_UI[getLocale()].reset.metaForgot, robots: { index: false, follow: false } };
}

export default function ForgotPasswordPage() {
  const ui = AUTH_UI[getLocale()];
  return (
    <div className="mb-auth-card">
      <Suspense fallback={<p className="mb-auth-loading">{ui.card.loading}</p>}>
        <ForgotPasswordForm />
      </Suspense>
    </div>
  );
}
