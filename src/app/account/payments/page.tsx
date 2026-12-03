import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AccountSettingsNav from "@/components/members/AccountSettingsNav";
import PayButton from "@/components/payments/PayButton";
import "@/components/payments/payments.css";
import { getSiteContent } from "@/content/get";
import { DATE_LOCALE } from "@/i18n/config";
import { getLocale, localHref } from "@/i18n/server";
import { fmt } from "@/i18n/ui";
import { ACCOUNT_UI } from "@/i18n/ui-sections/account";
import { getMemberProfile } from "@/lib/members/profile";
import { currentMember } from "@/lib/members/session";
import { loginHref } from "@/lib/members/types";
import { findPayable } from "@/lib/payments/catalog";
import { foundingFor } from "@/lib/payments/founding";
import { paymongoConfigured } from "@/lib/payments/paymongo";
import { paypalConfigured } from "@/lib/payments/paypal";
import { membershipStatus, syncPayment } from "@/lib/payments/service";
import { listMemberPayments } from "@/lib/payments/store";
import { formatCentavos, PAYMENT_METHOD_LABEL, PAYMENT_STATUS_LABEL, PAYMENTS_ACCOUNT_PATH } from "@/lib/payments/types";

export async function generateMetadata(): Promise<Metadata> {
  return { ...ACCOUNT_UI[getLocale()].meta.payments, robots: { index: false, follow: false } };
}

export const instant = false;

// Membership status (paid through / due) with "Pay next month", and every payment with its status and receipt info.
export default async function MemberPaymentsPage() {
  const member = await currentMember();
  if (!member) redirect(loginHref(localHref(PAYMENTS_ACCOUNT_PATH)));
  const locale = getLocale();
  const y = ACCOUNT_UI[locale].payments;
  const dateLabel = (iso?: string) => (iso ? new Date(iso).toLocaleDateString(DATE_LOCALE[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Manila" }) : "");

  const [profile, stored, content] = await Promise.all([getMemberProfile(member), listMemberPayments(member.id), getSiteContent()]);
  // Pending payments are re-checked with PayMongo, so a payment finished in another tab shows as paid.
  const payments = await Promise.all(stored.map((p) => (p.status === "pending" ? syncPayment(p) : p)));
  const status = await membershipStatus(member.id);
  const renew = status ? findPayable(content, status.itemId) : null;
  // A founding member renews at the approved rate only while one of the first six discounted months remains.
  const foundingCheck = renew ? await foundingFor(content, member.id, renew.item.id) : null;
  const foundingRenew = foundingCheck?.ok && foundingCheck.returning ? foundingCheck : null;

  const completeFields = [profile.firstName, profile.phone, profile.goal, profile.experience, profile.preferredTime, profile.contactPreference].filter(Boolean).length;
  const completion = Math.round((completeFields / 6) * 100);
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ");
  const initials = `${profile.firstName.slice(0, 1)}${profile.lastName.slice(0, 1)}` || "BC";
  const paidTotal = payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);

  return (
    <section className="ma-account ma-settings-page">
      <div className="shell ma-shell">
        <div className="ma-settings-layout">
          <AccountSettingsNav active="payments" name={name} email={member.email} initials={initials} completion={completion} />

          <div className="ma-settings-content">
            <header className="ma-settings-page-head">
              <p>{y.eyebrow}</p>
              <h1>{y.title}</h1>
            </header>

            <div className="py-member">
              {status ? (
                <>
                  <div>
                    <span>{y.membership}</span>
                    <strong>{status.itemName}</strong>
                    <small>{status.active ? fmt(status.daysLeft === 1 ? y.paidThroughOne : y.paidThrough, { date: dateLabel(status.paidThrough), days: status.daysLeft }) : fmt(y.ended, { date: dateLabel(status.paidThrough) })}</small>
                  </div>
                  {renew && (paymongoConfigured() || paypalConfigured()) && <PayButton itemId={renew.item.id} offer={foundingRenew ? "founding" : undefined} provider={paymongoConfigured() ? "paymongo" : "paypal"} label={`${status.active ? y.payNext : y.renew} · ${formatCentavos(foundingRenew ? foundingRenew.rate.amount : renew.amount)}`} />}
                </>
              ) : (
                <>
                  <div>
                    <span>{y.membership}</span>
                    <strong>{y.none}</strong>
                    <small>{y.pickPlan}</small>
                  </div>
                  <Link className="py-button py-button--link" href={localHref("/membership#tiers")}>{y.choosePlan} <span aria-hidden="true">→</span></Link>
                </>
              )}
            </div>

            <div className="ma-summary">
              <div><span>{y.count}</span><strong>{payments.length}</strong></div>
              <div><span>{y.paid}</span><strong>{payments.filter((p) => p.status === "paid").length}</strong></div>
              <div><span>{y.total}</span><strong>{formatCentavos(paidTotal)}</strong></div>
            </div>

            {payments.length === 0 ? (
              <p className="py-empty">{y.empty} <Link href={localHref("/membership/price-guide")}>{y.priceGuide}</Link>.</p>
            ) : (
              <ul className="py-history">
                {payments.map((p) => (
                  <li key={p.id} data-status={p.status}>
                    <div>
                      <strong>{p.itemName}{p.deposit ? ` ${y.deposit}` : ""}</strong>
                      <small>
                        {dateLabel(p.paidAt ?? p.createdAt)}
                        {p.method ? ` · ${PAYMENT_METHOD_LABEL[p.method] ?? p.method}` : ""}
                        {p.periodStart && p.periodEnd ? ` · ${fmt(y.covers, { from: dateLabel(p.periodStart), to: dateLabel(p.periodEnd) })}` : ""}
                        {p.test ? ` · ${y.test}` : ""}
                      </small>
                    </div>
                    <span className="py-amount">{formatCentavos(p.amount)}</span>
                    <span className="py-status">{(y.status as Record<string, string>)[p.status] ?? PAYMENT_STATUS_LABEL[p.status]}</span>
                    {p.status === "pending" && p.checkoutUrl && <a className="py-link" href={p.checkoutUrl}>{y.finish}</a>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
