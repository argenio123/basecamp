// Optimistic admin gate (spec §D.2). Docs: node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md
// Proxy runs on the Node.js runtime by default, so the node:crypto HMAC check in @/lib/auth/token works here.
// This is not the security boundary: every admin Server Action re-checks with requireAdmin(),
// and the CSV route handler re-checks the session itself (adminRequestSession).
import { NextResponse, type NextRequest } from "next/server";
import { verifySession } from "@/lib/auth/token";
import { MEMBER_COOKIE, verifyMemberSession } from "@/lib/members/token";
import { loginHref } from "@/lib/members/types";

// The sign-in page lives at /login (outside the matcher); next.config.ts permanently redirects /admin/login → /login,
// and config redirects run before Proxy.
export function proxy(request: NextRequest) {
  // Member-only pages (account and checkout): send visitors to the member log-in, then back. Browsing, contact,
  // early access and booking requests are public, so visitors only meet the log-in when they pay.
  if (!request.nextUrl.pathname.startsWith("/admin")) {
    if (verifyMemberSession(request.cookies.get(MEMBER_COOKIE)?.value ?? "", Date.now())) return NextResponse.next();
    // The log-in page opens in the page's language (/ko/account → /ko/account/login).
    return NextResponse.redirect(new URL(loginHref(`${request.nextUrl.pathname}${request.nextUrl.search}`), request.url));
  }
  const ok = verifySession(request.cookies.get("bc_admin_session")?.value ?? "", Date.now());
  if (ok) return NextResponse.next();
  // The CSV download is fetched directly, not navigated to: answer 401 rather than redirecting to the login page.
  if (request.nextUrl.pathname.startsWith("/admin/leads/export")) {
    return new NextResponse("Unauthorized", { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.redirect(new URL("/login", request.url));
}

// The member pages also exist in every other language (/fil/account, /ko/account/settings…): the same gate applies.
// Matchers must be static strings (proxy.md), so the locale list is written out here (src/i18n/config.ts LOCALE_PREFIX).
export const config = {
  matcher: [
    "/admin", "/admin/:path*", "/account", "/account/settings", "/account/history", "/account/payments", "/pay", "/pay/:path*",
    "/:locale(fil|bcl|ceb|ko|ja|zh|ru|pt|es)/account", "/:locale(fil|bcl|ceb|ko|ja|zh|ru|pt|es)/account/settings",
    "/:locale(fil|bcl|ceb|ko|ja|zh|ru|pt|es)/account/history", "/:locale(fil|bcl|ceb|ko|ja|zh|ru|pt|es)/account/payments",
  ],
};
