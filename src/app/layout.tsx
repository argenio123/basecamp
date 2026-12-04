import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import Footer from "@/components/layout/Footer";
import FooterGate from "@/components/layout/FooterGate";
import Header from "@/components/layout/Header";
import MobileActionBar from "@/components/layout/MobileActionBar";
import DictBoot from "@/components/i18n/DictBoot";
import LocaleHtml from "@/components/i18n/LocaleHtml";
import SkipLink from "@/components/i18n/SkipLink";
import HashForwarder from "@/components/nav/HashForwarder";
import OfferActivityTracker from "@/components/home/OfferActivityTracker";
import AnalyticsConsent from "@/components/privacy/AnalyticsConsent";
import JsonLd from "@/components/seo/JsonLd";
import AdminQuickEdit from "@/components/ui/AdminQuickEdit";
import { DEVICE_PROFILE_SCRIPT, RELOAD_TO_TOP_SCRIPT, REVEAL_BOOT_SCRIPT, ROUTE_SCOPE_SCRIPT } from "@/components/ui/boot-scripts";
import HeroReplay from "@/components/ui/HeroReplay";
import RouteScope from "@/components/ui/RouteScope";
import RouteScrollReset from "@/components/ui/RouteScrollReset";
import SiteReveal from "@/components/ui/SiteReveal";
import { getSiteContent } from "@/content/get";
import { getSections } from "@/content/sitemap";
import { KEYWORDS, POSITIONING_LINE, siteUrl } from "@/data/brand";
import { getUi } from "@/i18n/server";
import { gretaros } from "./fonts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Navbar text and its button labels (not a variable font, so the weight is named).
const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["500", "800"],
  subsets: ["latin"],
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "BaseCamp CamSur | Train. Transform. Thrive.",
    template: "%s | BaseCamp CamSur",
  },
  description: POSITIONING_LINE,
  keywords: KEYWORDS,
  openGraph: {
    type: "website",
    siteName: "BaseCamp CamSur",
    locale: "en_PH",
    title: "BaseCamp CamSur | Southeast Asia's Performance Playground",
    description: POSITIONING_LINE,
    images: [{ url: "/images/facilities/facility-aerial.jpg" }],
  },
  twitter: { card: "summary_large_image" },
};

// getSiteContent() is 'use cache' (tag site-content), so awaiting it here keeps every route prerenderable.
// One root layout for both locales (src/i18n/README.md): <html lang> and the header follow the URL on the client
// (LocaleHtml, Header). The footer: English here (FooterGate shows it on English pages only); every other language's
// footer comes from its folder's layout (src/app/<locale>/layout.tsx), so a page carries one footer, not ten.
// Layout code passes the locale explicitly: the request locale belongs to the page, not to the layout.
export default async function RootLayout({ children }: LayoutProps<"/">) {
  const c = await getSiteContent("en");
  // English here; the Header swaps in the URL locale's label on the client (ui.phaseCta).
  const phaseLabels = getUi("en").labels.phase;

  return (
    <LocaleHtml
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${gretaros.variable}`}
      // data-route and the reveal classes are set by the boot scripts before hydration, so the server HTML cannot match.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: DEVICE_PROFILE_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: ROUTE_SCOPE_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: RELOAD_TO_TOP_SCRIPT }} />
      </head>
      <body>
        {/* Loads only the page language's interface dictionary in the browser (4 Dec 2026, components/i18n/DictBoot). */}
        <DictBoot>
        <SkipLink />
        <RouteScope />
        <RouteScrollReset />
        <Header
          ctaLabel={(phaseLabels[c.settings.launchPhase] ?? phaseLabels["pre-launch"]).ctaLabel}
          launchPhase={c.settings.launchPhase}
          sections={getSections(c.programmes.featured)}
        />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <FooterGate><Footer locale="en" /></FooterGate>
        <MobileActionBar />
        <SiteReveal />
        <HeroReplay />
        <HashForwarder />
        <OfferActivityTracker />
        <AdminQuickEdit />
        <JsonLd />
        {/* Google Analytics loads only after the visitor accepts (no banner at all without a GA id). */}
        {gaId && <AnalyticsConsent gaId={gaId} />}
      </DictBoot>
      </body>
    </LocaleHtml>
  );
}
