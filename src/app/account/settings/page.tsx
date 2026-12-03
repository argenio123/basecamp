import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AccountSettingsNav from "@/components/members/AccountSettingsNav";
import PrivacyControls from "@/components/members/PrivacyControls";
import SystemSettingsForm from "@/components/members/SystemSettingsForm";
import { getLocale, localHref } from "@/i18n/server";
import { ACCOUNT_UI } from "@/i18n/ui-sections/account";
import { getMemberProfile } from "@/lib/members/profile";
import { currentMember } from "@/lib/members/session";
import { loginHref } from "@/lib/members/types";

export async function generateMetadata(): Promise<Metadata> {
  return { ...ACCOUNT_UI[getLocale()].meta.settings, robots: { index: false, follow: false } };
}
export const instant = false;

export default async function SystemSettingsPage() {
  const member = await currentMember();
  if (!member) redirect(loginHref(localHref("/account/settings")));
  const sy = ACCOUNT_UI[getLocale()].system;
  const profile = await getMemberProfile(member);
  const completeFields = [profile.firstName, profile.phone, profile.goal, profile.experience, profile.preferredTime, profile.contactPreference].filter(Boolean).length;
  const completion = Math.round((completeFields / 6) * 100);
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ");
  const initials = `${profile.firstName.slice(0, 1)}${profile.lastName.slice(0, 1)}` || "BC";

  return (
    <section className="ma-account ma-settings-page ma-system-page">
      <div className="shell ma-shell">
        <div className="ma-settings-layout">
          <AccountSettingsNav active="system" name={name} email={member.email} initials={initials} completion={completion} />
          <div className="ma-settings-content">
            <header className="ma-settings-page-head">
              <p>{sy.eyebrow}</p>
              <h1>{sy.title}</h1>
            </header>
            <SystemSettingsForm profile={profile} />
            <PrivacyControls email={member.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
