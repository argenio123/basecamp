import type { Metadata } from "next";
import Link from "next/link";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { RowsSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";
import { BOOKING_WINDOW_DAYS, CANCEL_CUTOFF_HOURS, HOLD_MINUTES } from "@/lib/bookings/types";

const PATH = "/membership/policies";

export const metadata: Metadata = {
  title: "Booking rules & policies",
  description: "BaseCamp CamSur booking rules: the 14-day booking window, 15-minute checkout hold, 12-hour cancellation cutoff, waitlist process and pass validity.",
  alternates: alternatesFor(PATH),
};

// These numbers are the rules enforced by the instant-booking implementation. Keep this page and
// src/lib/bookings/types.ts together when an operating rule changes. Terms that still need an owner decision remain
// visibly open instead of being inferred from another gym.
export default async function PoliciesPage() {
  const c = await getSiteContent();
  const tbc = t("To be confirmed");
  const validity = c.pricing.groups.flatMap((g) => g.items).filter((i) => i.visible && i.validity);

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero title={t("Booking rules.")} intro={t("The exact windows used online, how waitlists work, and which terms are still open before launch.")} image="/images/membership/generated/price-guide-gym-reception-v2.webp" imageAlt={t("Gym reception staff helping a visitor beside accreditation displays")} />}
      glance={{ summary: t("14 days to book.\n12 hours to cancel.\n15 minutes to pay."), statement: true }}
      related={["/about/faq", "/membership/price-guide"]}
      cta={<CtaBand eyebrow={t("Questions?")} title={t("Ask before you join.")} label={t("Contact us")} href="/contact" />}
    >
      <RowsSection id="set" eyebrow={t("Live booking rules")} title={t("The numbers the website enforces.")} pendingLabel={tbc} rows={[
        { label: t("Booking window"), value: t("Book an eligible class up to {days} days ahead, including today. Sessions that are not open for instant booking use the request form.", { days: BOOKING_WINDOW_DAYS }) },
        { label: t("Checkout hold"), value: t("An unpaid place is held for {minutes} minutes while you complete checkout. If the hold expires, the place returns to the class.", { minutes: HOLD_MINUTES }) },
        { label: t("Free cancellation"), value: t("Cancel an eligible class from your account until {hours} hours before it starts. For an online-paid class, the team handles the refund to the original payment method; provider processing times vary.", { hours: CANCEL_CUTOFF_HOURS }) },
        { label: t("Late cancellation"), value: t("Inside the {hours}-hour cutoff, self-service cancellation closes. Contact the team if an emergency prevents you from attending; a refund or returned credit is not automatic.", { hours: CANCEL_CUTOFF_HOURS }) },
        { label: t("Waitlist"), value: t("When a class is full, submit a waitlist request. The team contacts you if a place opens; you are not booked until they confirm it.") },
        { label: t("Booking requests"), value: t("A request for a class, appointment, camp or group visit is not a reservation. It becomes a booking only when the team confirms it by email or phone.") },
        { label: t("Online minimum age"), value: t("You must be 18 or older to send a booking request, create an account or pay online. Ask the team before arranging participation for anyone under 18.") },
        ...validity.map((i) => ({ label: i.name, value: i.validity })),
      ]} />

      <RowsSection id="to-confirm" eyebrow={t("Open before launch")} title={t("Terms that still need an owner decision.")} intro={<>{t("These are not hidden or guessed. The BaseCamp team will publish the final terms here and in the")} <Link href="/terms" className="fq-inline">{t("terms of use")}</Link>.</>} pendingLabel={tbc} rows={[
        { label: t("No-shows"), value: t("Whether a missed class uses a class-pack credit or triggers another account consequence."), pending: true },
        { label: t("Membership freeze"), value: t("Whether and for how long you can pause a membership."), pending: true },
        { label: t("Other refunds"), value: t("Cancellation and refund windows for memberships, recovery appointments, camps and group bookings."), pending: true },
        { label: t("Participation age"), value: t("The youngest age allowed to train or use recovery facilities, and the supervision rules for under-18s."), pending: true },
      ]}>
        <p className="ib-note">{t("Nothing in these rules limits rights provided by Philippine consumer law.")} {t("Have a question these do not answer yet?")} <Link href={localHref("/contact")} className="fq-inline">{t("Contact the team")}</Link>.</p>
      </RowsSection>
    </DetailTemplate>
  );
}
