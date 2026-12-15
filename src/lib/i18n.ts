import { useCallback } from "react";
import { useUiStore, type Lang } from "@/stores/uiStore";
import { formatTaka, num } from "./utils";

/** A piece of copy in both languages. Bangla is the default UI language. */
export interface L {
  bn: string;
  en: string;
}

/**
 * const { t, lang, taka, n } = useT();
 * t({ bn: "অর্ডার করুন", en: "Order now" })
 */
export const useT = () => {
  const lang = useUiStore((s) => s.lang);
  const t = useCallback((l: L) => l[lang], [lang]);
  const taka = useCallback((amount: number) => formatTaka(amount, lang), [lang]);
  const n = useCallback((v: number | string) => num(v, lang), [lang]);
  return { lang, t, taka, n };
};

export type { Lang };
