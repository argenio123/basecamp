import localFont from "next/font/local";

/**
 * Gretaros: the homepage display face (all-caps), shared site-wide through the --font-display variable so the
 * navigation pages (Classes, Facilities, Membership, Schedule, Visit, About) use the same headline type.
 */
const gretarosFace = localFont({
  src: "./fonts/Gretaros-Regular.otf",
  display: "swap",
  weight: "400",
  style: "normal",
  variable: "--font-display",
});

/**
 * Gretaros draws Latin only. Its className also carries the marker class "font-display", so pages in a script it cannot
 * draw (Russian, Korean, Japanese, Chinese) can set the whole heading in one system face (src/styles/i18n-locales.css)
 * instead of mixing Gretaros Latin with fallback glyphs.
 */
export const gretaros = { ...gretarosFace, className: `${gretarosFace.className} font-display` };

