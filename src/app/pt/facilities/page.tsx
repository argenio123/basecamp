// Portuguese (mirrored from src/app/fil by scripts/gen-locale-routes.mjs) /facilities (design: src/i18n/README.md): the English page module rendered in this language, statically prerendered.
import * as en from "@/app/facilities/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("pt", "/facilities", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
