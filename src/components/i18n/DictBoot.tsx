"use client";

import { use, type ReactNode } from "react";
import { useLocale } from "@/i18n/client";
import { isDictLocale, registerUiDict, uiDict, type Dict, type DictLocale } from "@/i18n/dicts";
import { UI_DICT_LOADERS } from "@/i18n/ui-dict-loaders";

/** One load per language and page session; `use()` needs the same promise on every render. */
const pending = new Map<DictLocale, Promise<Dict>>();
function load(locale: DictLocale): Promise<Dict> {
  let p = pending.get(locale);
  if (!p) {
    p = UI_DICT_LOADERS[locale]().then((dict) => {
      registerUiDict(locale, dict);
      return dict;
    });
    pending.set(locale, p);
  }
  return p;
}

/**
 * Wraps the page (root layout, 4 Dec 2026) so every Client Component renders with its language's interface strings,
 * while the browser downloads only that one dictionary. English and Filipino need none. For a dictionary language it
 * waits (React `use`) for the language's chunk before rendering the page: during server rendering and prerendering the
 * import resolves on the server, so the HTML is already translated; in the browser, hydration waits for one small file.
 * Switching language in the browser keeps the current page on screen until the new dictionary has arrived.
 */
export default function DictBoot({ children }: { children: ReactNode }) {
  const locale = useLocale();
  if (isDictLocale(locale) && !uiDict(locale)) registerUiDict(locale, use(load(locale)));
  return children;
}
