import type { Metadata } from "next";
import Link from "next/link";
import SessionEnded from "@/components/members/SessionEnded";
import { PRIVACY_EMAIL } from "@/data/brand";
import { PRIVACY_PATH } from "@/data/legal";
import "@/styles/privacy-controls.css";
import { getLocale, localHref } from "@/i18n/server";
import { ACCOUNT_UI } from "@/i18n/ui-sections/account";

export async function generateMetadata(): Promise<Metadata> {
  return { ...ACCOUNT_UI[getLocale()].meta.deleted, robots: { index: false, follow: false } };
}

// Static confirmation shown after self-service account deletion (src/lib/members/privacy-actions.ts).
export default function AccountDeletedPage() {
  const d = ACCOUNT_UI[getLocale()].deleted;
  return (
    <section className="pc-deleted">
      <SessionEnded />
      <div className="shell">
        <div className="pc-deleted-card" role="status">
          <p className="pc-eyebrow">{d.eyebrow}</p>
          <h1>{d.title}</h1>
          <p>{d.body}</p>
          <p>
            {d.questions} <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
            {" "}{d.see} <Link href={localHref(`${PRIVACY_PATH}#retention`)}>{d.policy}</Link> {d.details}
          </p>
          <p><Link className="button button-dark" href={localHref("/")}>{d.home}</Link></p>
        </div>
      </div>
    </section>
  );
}
