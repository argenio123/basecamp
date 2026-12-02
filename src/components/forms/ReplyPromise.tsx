import { Fragment } from "react";
import { getUi, t } from "@/i18n/server";

/**
 * Reply promise shown once an inquiry is sent: when to expect an answer and, when the site has them, WhatsApp
 * (whatsappUrl()) and Messenger (messengerUrl(), src/data/brand.ts) as the fallback if no reply comes.
 * Server Component (text by t(), src/i18n/fil/phrases.ts): /contact renders it and hands it to the client
 * InterestForm as its `replyPromise` prop, which shows it on the "Request received" step.
 */
export default function ReplyPromise({ whatsappHref, messengerHref, className }: { whatsappHref?: string; messengerHref?: string; className?: string }) {
  const newTab = getUi().common.opensNewTab;
  const channels = [
    whatsappHref ? { href: whatsappHref, label: t("WhatsApp") } : null,
    messengerHref ? { href: messengerHref, label: t("Messenger") } : null,
  ].filter((c): c is { href: string; label: string } => c !== null);
  return (
    <p className={className}>
      {t("We reply within one business day.")}
      {channels.length > 0 && <>
        {" "}{t("No reply by then? Message us on")}{" "}
        {channels.map((c, n) => (
          <Fragment key={c.href}>
            {n > 0 && ` ${t("or")} `}
            <a href={c.href} target="_blank" rel="noreferrer">{c.label}<span className="sr-only"> {newTab}</span></a>
          </Fragment>
        ))}.
      </>}
    </p>
  );
}
