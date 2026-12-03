import * as en from "@/app/visit/guides/manila/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("zh", "/visit/guides/manila", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
