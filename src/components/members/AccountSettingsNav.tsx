import Link from "next/link";
import { getLocale, localHref } from "@/i18n/server";
import { ACCOUNT_UI } from "@/i18n/ui-sections/account";
import { fmt } from "@/i18n/ui";

type SettingsArea = "profile" | "history" | "payments" | "system";
type NavIconName = "profile" | "history" | "payments" | "system";

const NAV_ITEMS: Array<{ href: string; icon: NavIconName; area: SettingsArea }> = [
  { href: "/account", icon: "profile", area: "profile" },
  { href: "/account/history", icon: "history", area: "history" },
  { href: "/account/payments", icon: "payments", area: "payments" },
  { href: "/account/settings", icon: "system", area: "system" },
];

function NavIcon({ name }: { name: NavIconName }) {
  if (name === "profile") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>;
  if (name === "history") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6M4 4v4.6h4.6M12 8v4l3 2" /></svg>;
  if (name === "payments") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h4" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6" /></svg>;
}

export default function AccountSettingsNav({ active, name, email, initials, completion }: { active: SettingsArea; name: string; email: string; initials: string; completion: number }) {
  const ui = ACCOUNT_UI[getLocale()].nav;
  return (
    <aside className="ma-settings-sidebar" aria-label={ui.aria}>
      <header className="ma-sidebar-head"><span>{ui.eyebrow}</span><h2>{ui.title}</h2></header>
      <div className="ma-sidebar-member">
        <span className="ma-sidebar-avatar" aria-hidden="true">{initials}</span>
        <div><strong>{name || ui.member}</strong><small>{email}</small></div>
      </div>
      <div className="ma-sidebar-progress" aria-label={fmt(ui.progressAria, { n: completion })}>
        <span><b>{ui.profile}</b><small>{fmt(ui.complete, { n: completion })}</small></span>
        <i aria-hidden="true"><b style={{ width: `${completion}%` }} /></i>
      </div>
      <nav>
        <p>{ui.manage}</p>
        {NAV_ITEMS.map((item) => {
          const selected = item.area === active;
          return (
            <Link key={item.href} href={localHref(item.href)} className={selected ? "is-active" : undefined} aria-current={selected ? "page" : undefined}>
              <span><NavIcon name={item.icon} /></span>
              <span><strong>{ui.items[item.area]}</strong></span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
