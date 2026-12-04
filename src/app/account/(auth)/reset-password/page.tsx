import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/members/PasswordResetForms";
import { getLocale } from "@/i18n/server";
import { AUTH_UI } from "@/i18n/ui-sections/auth";

// Self-service password reset, step 2 (4 Dec 2026): the emailed link (?token=…) lands here to set a new password.
// The token is read on the client, so the page stays static; it is checked again by the resetPassword action.
export function generateMetadata(): Metadata {
  return { ...AUTH_UI[getLocale()].reset.metaReset, robots: { index: false, follow: false } };
}

export default function ResetPasswordPage() {
  const ui = AUTH_UI[getLocale()];
  return (
    <div className="mb-auth-card">
      <Suspense fallback={<p className="mb-auth-loading">{ui.card.loading}</p>}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
