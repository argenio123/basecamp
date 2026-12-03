import type { Metadata } from "next";
import { redirect } from "next/navigation";
import MemberBookings from "@/components/bookings/MemberBookings";
import AccountSettingsNav from "@/components/members/AccountSettingsNav";
import MemberHistory from "@/components/members/MemberHistory";
import { getMemberActivity } from "@/lib/members/activity";
import { getLocale, localHref } from "@/i18n/server";
import { ACCOUNT_UI } from "@/i18n/ui-sections/account";
import { getMemberProfile } from "@/lib/members/profile";
import { currentMember } from "@/lib/members/session";
import { loginHref } from "@/lib/members/types";

export async function generateMetadata(): Promise<Metadata> {
  return { ...ACCOUNT_UI[getLocale()].meta.history, robots: { index: false, follow: false } };
}

export const instant = false;

export default async function MemberHistoryPage() {
  const member = await currentMember();
  if (!member) redirect(loginHref(localHref("/account/history")));
  const h = ACCOUNT_UI[getLocale()].history;

  const [profile, activity] = await Promise.all([getMemberProfile(member), getMemberActivity(member.email, member.id)]);
  const completeFields = [profile.firstName, profile.phone, profile.goal, profile.experience, profile.preferredTime, profile.contactPreference].filter(Boolean).length;
  const completion = Math.round((completeFields / 6) * 100);
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ");
  const initials = `${profile.firstName.slice(0, 1)}${profile.lastName.slice(0, 1)}` || "BC";
  const completed = activity.filter((item) => item.status === "completed").length;
  const inProgress = activity.length - completed;

  return (
    <section className="ma-account ma-settings-page ma-history-page">
      <div className="shell ma-shell">
        <div className="ma-settings-layout">
          <AccountSettingsNav active="history" name={name} email={member.email} initials={initials} completion={completion} />

          <div className="ma-settings-content">
            <header className="ma-settings-page-head ma-history-page-head">
              <p>{h.eyebrow}</p>
              <h1>{h.title}</h1>
            </header>

            <div className="ma-summary ma-history-overview">
              <div><span>{h.recent}</span><strong>{activity.length}</strong></div>
              <div><span>{h.open}</span><strong>{inProgress}</strong></div>
              <div><span>{h.completed}</span><strong>{completed}</strong></div>
            </div>

            <MemberBookings memberId={member.id} />

            <MemberHistory items={activity} />
          </div>
        </div>
      </div>
    </section>
  );
}
