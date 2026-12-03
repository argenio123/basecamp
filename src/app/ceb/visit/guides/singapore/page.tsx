import * as en from "@/app/visit/guides/singapore/page";
import { localizedRoute } from "@/i18n/route";

const route = localizedRoute("ceb", "/visit/guides/singapore", en);
export default route.Page;
export const generateMetadata = route.generateMetadata;
