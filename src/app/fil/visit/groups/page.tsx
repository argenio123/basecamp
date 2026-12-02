// Filipino /visit/groups (design: src/i18n/README.md): the English page module rendered in Filipino, statically prerendered.
import * as en from "@/app/visit/groups/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("fil", "/visit/groups", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
