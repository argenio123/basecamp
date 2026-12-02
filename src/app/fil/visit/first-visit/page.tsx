// Filipino /visit/first-visit (design: src/i18n/README.md): the English page module rendered in Filipino, statically prerendered.
import * as en from "@/app/visit/first-visit/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("fil", "/visit/first-visit", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
