import type { Metadata } from "next";
import Link from "next/link";
import { DetailTemplate } from "@/components/nav/PageTemplates";
import { ChecklistSection, RowsSection, TileSection } from "@/components/sections/InfoSections";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import { getSiteContent } from "@/content/get";
import { alternatesFor } from "@/i18n/paths";
import { localHref, t } from "@/i18n/server";

const PATH = "/visit/groups";
const REQUEST = "/schedule/book?service=corporate";

export const metadata: Metadata = {
  title: "Groups & teams",
  description: "Bring a school team, gym, company or office to BaseCamp CamSur: who group bookings are for, what to tell us, and how to send a group request.",
  alternates: alternatesFor(PATH),
};

// Group and team enquiries (benchmark report: Thanyapura /sports-camps/, Wanderlust /bring-your-retreat). The request
// itself is the booking form's group option (?service=corporate). Group rates come from the corporate price item
// (on request); rooms, transfers and minimum group size are owner decisions, shown as "to be confirmed".
export default async function GroupsPage() {
  const c = await getSiteContent();
  const corporate = c.pricing.groups.find((g) => g.id === "corporate")?.items.find((i) => i.visible);
  const tbc = t("To be confirmed");

  return (
    <DetailTemplate
      path={PATH}
      hero={<PageHero title={t("Bring your group.")} intro={t("Teams, gyms, companies and offices: tell us who is coming and what you need, and we put the plan together with you.")} image="/images/visit/generated/basecamp-camp-group.webp" imageAlt={t("BaseCamp camp guests relaxing with their coach between training blocks")} />}
      glance={{ summary: t("School teams.\nGyms and companies.\nOne request."), statement: true }}
      cta={<CtaBand eyebrow={t("Groups & teams")} title={t("Send a group request.")} label={t("Send a group request")} href={REQUEST} />}
    >
      <TileSection id="who" eyebrow={t("Who it's for")} title={t("Groups we plan for.")} intro={corporate?.description} items={[
        { title: t("School and university teams"), body: t("A training block for a squad before a season or a race.") },
        { title: t("Gyms and run clubs"), body: t("Bring your members for a coached session or a weekend away.") },
        { title: t("Companies"), body: t("Team building, group training and wellness off-sites.") },
        { title: t("LGUs and public offices"), body: t("Wellness days and group sessions for staff.") },
      ]} />

      <ChecklistSection id="tell-us" eyebrow={t("What to tell us")} title={t("One request covers it.")} items={[
        t("Group type and how many people"),
        t("Dates: fixed, tentative or not decided yet"),
        t("Training, recovery or both"),
        t("Whether you need meals, rooms or transfers"),
        t("Your budget, if you have one"),
      ]}>
        <p className="ib-note">{t("Sending a request does not confirm a reservation. The team replies with availability and a quote.")}</p>
        <p className="ib-actions"><Link className="sd-ev-go sd-ev-go-fill" href={localHref(REQUEST)}>{t("Send a group request")}</Link></p>
      </ChecklistSection>

      <RowsSection id="terms" eyebrow={t("Prices and terms")} title={t("What is set so far.")} pendingLabel={tbc} rows={[
        { label: t("Group rates"), value: t("Quoted on request for each group.") },
        { label: t("Rooms and transfers"), value: t("Which stays and transfers can be arranged with a group booking."), pending: true },
        { label: t("Group size"), value: t("The smallest and largest group per session."), pending: true },
        { label: t("Deposits and cancellation"), value: t("Published with the booking rules before opening."), pending: true },
      ]} />
    </DetailTemplate>
  );
}
