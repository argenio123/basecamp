import type { Metadata } from "next";
import Link from "next/link";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { RowsSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

const PATH = "/membership/policies";

export const metadata: Metadata = {
  title: "Booking rules & policies",
  description: "BaseCamp CamSur booking rules and membership policies: what is already set (pass validity, how bookings are confirmed) and what is published before opening.",
  alternates: alternatesFor(PATH),
};

// Booking rules (benchmark report: Third Space /booking-rules/, Body Factory policy FAQ). The structure is set now;
// cancellation, freeze, refund, no-show, waitlist, booking window and minimum age are owner decisions, so they show
// as "to be confirmed" with a line on what each will cover. Validity rows come from the pricing content, so they
// follow admin edits.
export default async function PoliciesPage() {
  const c = await getSiteContent();
  const tbc = t("To be confirmed");
  const validity = c.pricing.groups.flatMap((g) => g.items).filter((i) => i.visible && i.validity);

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero title={t("Booking rules.")} intro={t("What is already set, and the terms we publish before opening.")} image="/images/membership/generated/price-guide-gym-reception-v2.webp" imageAlt={t("Gym reception staff helping a visitor beside accreditation displays")} />}
      glance={{ summary: t("What is set.\nWhat is still open.\nNo surprises."), statement: true }}
      related={["/about/faq", "/membership/price-guide"]}
      cta={<CtaBand eyebrow={t("Questions?")} title={t("Ask before you join.")} label={t("Contact us")} href="/contact" />}
    >
      <RowsSection id="set" eyebrow={t("Set now")} title={t("What we can tell you today.")} pendingLabel={tbc} rows={[
        { label: t("Booking requests"), value: t("Every request is confirmed by the team by email or phone. A request is not a booking until it is confirmed.") },
        ...validity.map((i) => ({ label: i.name, value: i.validity })),
      ]} />

      <RowsSection id="to-confirm" eyebrow={t("To be confirmed before opening")} title={t("Still being set.")} intro={<>{t("The BaseCamp team publishes these terms here and in the")} <Link href="/terms" className="fq-inline">{t("terms of use")}</Link> {t("before opening.")}</>} pendingLabel={tbc} rows={[
        { label: t("Booking window"), value: t("How far ahead you can book a class."), pending: true },
        { label: t("Late cancellation"), value: t("How late you can cancel a class without losing it."), pending: true },
        { label: t("No-shows"), value: t("What happens if you miss a booked class."), pending: true },
        { label: t("Waitlist"), value: t("How a place is offered when a full class frees up."), pending: true },
        { label: t("Membership freeze"), value: t("Whether and for how long you can pause a membership."), pending: true },
        { label: t("Refunds"), value: t("When a payment can be refunded."), pending: true },
        { label: t("Minimum age"), value: t("The youngest age allowed to train, and the rules for under-18s."), pending: true },
      ]}>
        <p className="ib-note">{t("Have a question these do not answer yet?")} <Link href={localHref("/contact")} className="fq-inline">{t("Contact the team")}</Link>.</p>
      </RowsSection>
    </DetailTemplate>
  );
}
