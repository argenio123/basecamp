// The browser (and server-side rendering of Client Components) side of "#ui-dicts": no dictionary is bundled here.
// The page's dictionary arrives on demand through DictBoot (src/components/i18n/DictBoot.tsx).
import type { Dict, DictLocale } from "./dicts";

export const SERVER_UI_DICTS: Partial<Record<DictLocale, Dict>> = {};
