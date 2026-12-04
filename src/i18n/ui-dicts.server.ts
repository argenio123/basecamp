// Interface dictionaries (ui.json) for server code: Server Components, Server Actions and route handlers (the
// "react-server" condition of "#ui-dicts" in package.json). Browsers never load this file; they fetch only their
// page's dictionary (src/i18n/ui-dict-loaders.ts, src/components/i18n/DictBoot.tsx).
import bclUi from "./locales/bcl/ui.json";
import cebUi from "./locales/ceb/ui.json";
import esUi from "./locales/es/ui.json";
import jaUi from "./locales/ja/ui.json";
import koUi from "./locales/ko/ui.json";
import ptUi from "./locales/pt/ui.json";
import ruUi from "./locales/ru/ui.json";
import zhUi from "./locales/zh/ui.json";
import type { Dict, DictLocale } from "./dicts";

export const SERVER_UI_DICTS: Partial<Record<DictLocale, Dict>> = { bcl: bclUi, ceb: cebUi, ko: koUi, ja: jaUi, zh: zhUi, ru: ruUi, pt: ptUi, es: esUi };
