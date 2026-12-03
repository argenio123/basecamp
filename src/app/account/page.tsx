import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AccountSettingsNav from "@/components/members/AccountSettingsNav";
import AccountForms from "@/components/members/AccountForms";
import { getLocale, localHref } from "@/i18n/server";
import { ACCOUNT_UI } from "@/i18n/ui-sections/account";
import { getMemberProfile } from "@/lib/members/profile";
import { currentMember } from "@/lib/members/session";
import { loginHref } from "@/lib/members/types";

export async function generateMetadata(): Promise<Metadata> {
  return { ...ACCOUNT_UI[getLocale()].meta.profile, robots: { index: false, follow: false } };
}

export const instant = false;

export default async function MemberAccountPage() {
  const member = await currentMember();
  if (!member) redirect(loginHref(localHref("/account")));
  const ui = ACCOUNT_UI[getLocale()];
  const p = ui.profile;
  const profile = await getMemberProfile(member);
  const completeFields = [profile.firstName, profile.phone, profile.goal, profile.experience, profile.preferredTime, profile.contactPreference].filter(Boolean).length;
  const completion = Math.round((completeFields / 6) * 100);
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ");
  const initials = `${profile.firstName.slice(0, 1)}${profile.lastName.slice(0, 1)}` || "BC";

  return (
    <section className="ma-account ma-settings-page">
      <div className="shell ma-shell">
        <div className="ma-settings-layout">
          <AccountSettingsNav active="profile" name={name} email={member.email} initials={initials} completion={completion} />

          <div className="ma-settings-content">
            <header className="ma-settings-page-head">
              <p>{p.eyebrow}</p>
              <h1>{p.title}</h1>
            </header>

            <div className="ma-summary">
              <div><span>{p.focus}</span><strong>{(ui.options.goal as Record<string, string>)[profile.goal] ?? p.chooseGoal}</strong></div>
              <div><span>{p.window}</span><strong>{(ui.options.time as Record<string, string>)[profile.preferredTime] ?? p.setTime}</strong></div>
              <div><span>{p.status}</span><strong>{completion === 100 ? p.ready : p.left}</strong></div>
            </div>

            <AccountForms email={member.email} profile={profile} />
          </div>
        </div>
      </div>
    </section>
  );
}
