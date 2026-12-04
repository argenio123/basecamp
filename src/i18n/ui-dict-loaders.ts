// One code-split chunk per dictionary language (4 Dec 2026): the browser downloads only the interface dictionary of
// the page's language, when it is needed. Client-safe.
import type { Dict, DictLocale } from "./dicts";

const pick = (m: { default: Dict }) => m.default;

export const UI_DICT_LOADERS: Record<DictLocale, () => Promise<Dict>> = {
  bcl: () => import("./locales/bcl/ui.json").then(pick),
  ceb: () => import("./locales/ceb/ui.json").then(pick),
  ko: () => import("./locales/ko/ui.json").then(pick),
  ja: () => import("./locales/ja/ui.json").then(pick),
  zh: () => import("./locales/zh/ui.json").then(pick),
  ru: () => import("./locales/ru/ui.json").then(pick),
  pt: () => import("./locales/pt/ui.json").then(pick),
  es: () => import("./locales/es/ui.json").then(pick),
};
