"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/client";
import { basePath, localizedHref } from "@/i18n/paths";
import { UI } from "@/i18n/ui";

/**
 * Phone-only action bar (benchmark "reach 9", Mobile: a sticky Book · Prices · Message bar, as Unit 27 keeps its
 * main actions in reach). Hidden at 761px and wider by CSS (globals.css .mab), and inside the account, checkout and
 * admin flows, which have their own actions. "Message us" goes to /contact rather than WhatsApp because the phone
 * number is still unconfirmed (owner decision), so it is not pushed onto every page.
 */
const HIDDEN = ["/account", "/pay", "/admin", "/login"];

export default function MobileActionBar() {
  const locale = useLocale();
  const ui = UI[locale].mobileBar;
  const pathname = basePath(usePathname() ?? "/");
  if (HIDDEN.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  const links = [
    { href: "/schedule/book", label: ui.book, primary: true },
    { href: "/membership/price-guide", label: ui.prices },
    { href: "/contact", label: ui.contact },
  ];
  return (
    <nav className="mab" aria-label={ui.label}>
      {links.map((l) => (
        <Link key={l.href} href={localizedHref(l.href, locale)} className={l.primary ? "mab-link mab-primary" : "mab-link"} aria-current={pathname === l.href ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
