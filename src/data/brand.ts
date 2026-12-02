// Static brand constants for metadata, JSON-LD and shared notes (spec §B.16).
// Editable positioning copy lives in content `story.positioning`.

export const SITE_NAME = "BaseCamp CamSur";
export const POSITIONING_LINE = "BaseCamp CamSur is Southeast Asia's Performance Playground, where athletes, beginners, and travelers come to train, recover, and connect: shaped by nature, structured training, and community.";
export const TAGLINE = "Train. Transform. Thrive.";
export const SHORT_LINE = "Train hard. Recover deeper. Live outdoors.";
export const PLAYGROUND = "Southeast Asia's Performance Playground.";
export const PROOF_ROW = ["Purpose-built plans", "Structured training", "Community focus", "Phased facility plan"] as const;
export const PRIVACY_EMAIL = "basecampcamsur@gmail.com";
// Kept in line with the privacy policy (/privacy): details are used to handle the request and, with consent, for updates.
export const PRIVACY_NOTE = `We use your details to handle your request and, if you agree, to send BaseCamp CamSur updates. To access or delete your data, email ${PRIVACY_EMAIL}.`;
export const KEYWORDS = [
  "BaseCamp CamSur", "Camarines Sur", "CamSur Philippines", "sports tourism", "CrossFit-style training", "HYROX-style training", "functional fitness",
  "hybrid athletes", "recovery", "cold plunge", "sauna", "contrast therapy", "training camps", "fitness holidays", "wellness retreat",
  "gym near me Naga", "Pili Camarines Sur gym", "Southeast Asia's Performance Playground",
];
export const POSTAL_ADDRESS = { streetAddress: "Capitol Complex", addressLocality: "Pili", postalCode: "4418", addressRegion: "Camarines Sur", addressCountry: "PH" } as const;
// Public routes: see getPublicPaths() in src/content/sitemap.ts (single source of truth).

/** Absolute site origin, without a trailing slash. */
export function siteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

export function directionsUrl(mapsQuery: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
}

/** WhatsApp chat link for the contact phone (settings.contact.phoneE164), with an optional opening message; "" without a number. */
export function whatsappUrl(phoneE164: string, text?: string): string {
  const digits = phoneE164.replace(/\D/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

/**
 * Messenger link (m.me/<page>) for the Facebook entry in settings.socials: the page name from its URL
 * (facebook.com/<page>), else its handle. "" when no Facebook page or handle is set, so no Messenger link shows.
 */
export function messengerUrl(socials: readonly { platform: string; url: string; handle?: string }[]): string {
  const facebook = socials.find((s) => s.platform.trim().toLowerCase() === "facebook" && (s.url || s.handle));
  if (!facebook) return "";
  let page = "";
  try { page = new URL(facebook.url).pathname.split("/").filter(Boolean)[0] ?? ""; } catch { /* not a URL: use the handle */ }
  if (!page || ["profile.php", "pages", "people", "groups", "share"].includes(page)) page = (facebook.handle ?? "").trim().replace(/^@/, "");
  return /^[\w.-]+$/.test(page) ? `https://m.me/${page}` : "";
}

/**
 * Facilities walkthrough video (Cloudinary H.264 copies of the 1920×1080 source Sequence_75_1). Width AND height are
 * pinned (c_scale) at 16:9: a width-only resize came back 4:3 and stretched the picture.
 * Used by the /facilities hero (1920 desktop, 1280 mobile) and the Facilities mega-menu card (960, ~2.5 MB).
 */
export const facilitiesVideo = (width: number, height: number) =>
  `https://res.cloudinary.com/nkk9rbc7/video/upload/q_auto,w_${width},h_${height},c_scale,vc_h264/Sequence_75_1.mp4`;
/** Frame 0 of the facilities video as a JPEG (~49 KB at 960×540): the video's own poster, so the menu card shows the
 *  video's opening shot until playback starts from that same frame (no switch from a different still). */
export const facilitiesVideoFrame = (width: number, height: number) =>
  `https://res.cloudinary.com/nkk9rbc7/video/upload/so_0,q_auto,w_${width},h_${height},c_scale/Sequence_75_1.jpg`;

/** Homepage hero video (Cloudinary H.264 copy of the 1920×1080 source NEON, ~9.8 MB at 1920 vs ~80 MB raw). */
export const homeHeroVideo = (width: number, height: number) =>
  `https://res.cloudinary.com/nkk9rbc7/video/upload/q_auto,w_${width},h_${height},c_scale,vc_h264/NEON.mp4`;

/** Lightweight opening frame used while the responsive homepage video is being selected and buffered. */
export const homeHeroVideoFrame = (width: number, height: number) =>
  `https://res.cloudinary.com/nkk9rbc7/video/upload/so_0,q_auto,w_${width},h_${height},c_scale/NEON.jpg`;
