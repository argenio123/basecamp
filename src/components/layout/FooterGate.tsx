"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LOGIN_PATH } from "@/content/sitemap";
import type { Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/client";

/**
 * The root layout renders the server Footer once per locale (it cannot know the page's locale); this shows the one for
 * the URL's locale, falling back to English. Hidden on the admin and login pages.
 */
export default function FooterGate({ children, footers }: { children: ReactNode; footers?: Partial<Record<Locale, ReactNode>> }) {
  const pathname = usePathname();
  const locale = useLocale();
  if (pathname.startsWith("/admin") || pathname === LOGIN_PATH) return null;
  return <>{footers?.[locale] ?? children}</>;
}
