import * as en from "@/app/visit/guides/jakarta/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("ceb", "/visit/guides/jakarta", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
