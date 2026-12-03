import * as en from "@/app/visit/guides/manila/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("bcl", "/visit/guides/manila", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
