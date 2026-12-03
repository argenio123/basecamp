import type { Metadata } from "next";
import AuthCard from "@/components/members/AuthCard";
import { getLocale } from "@/i18n/server";
import { AUTH_UI } from "@/i18n/ui-sections/auth";

// In the page's language: the other languages' route files call this under their locale (src/i18n/route.tsx).
export function generateMetadata(): Metadata {
  return { ...AUTH_UI[getLocale()].meta.signup, robots: { index: false, follow: false } };
}

export default function MemberSignupPage() {
  return <AuthCard mode="signup" />;
}
