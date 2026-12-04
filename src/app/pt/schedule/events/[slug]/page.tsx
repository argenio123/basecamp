// Portuguese (mirrored from src/app/fil by scripts/gen-locale-routes.mjs) /schedule/events/[slug] (design: src/i18n/README.md): the English race page rendered in this language,
// statically prerendered for every race slug (same generateStaticParams as English).
import type { Metadata, ResolvingMetadata } from "next";
import * as en from "@/app/schedule/events/[slug]/page";
import { PROPOSED_RACES } from "@/data/proposed";
import { alternatesFor } from "@/i18n/paths";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("pt", "/schedule/events/*", en);
export default route.Page;
export { generateStaticParams } from "@/app/schedule/events/[slug]/page";
// Segment config is read statically, so it is repeated here rather than re-exported (same values as English).
export const ensureStatic = "navigation";
export const instant = false;

// localizedRoute() builds alternates from its fixed path; this route's canonical/hreflang need the real slug.
export async function generateMetadata(props: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }, parent: ResolvingMetadata): Promise<Metadata> {
  const meta = await route.generateMetadata(props, parent);
  const { slug } = await props.params;
  if (!PROPOSED_RACES.some((r) => r.slug === slug)) return meta;
  return { ...meta, alternates: alternatesFor(`/schedule/events/${slug}`, "pt") };
}
