import * as en from "@/app/visit/guides/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("ru", "/visit/guides", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
