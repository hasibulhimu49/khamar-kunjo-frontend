import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Lang } from "@/stores/uiStore";

/** Merge Tailwind classes. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Latin digits → Bangla digits ("580" → "৫৮০"). */
export const toBnDigits = (s: string) => s.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

/** Numbers follow the UI language. */
export const num = (n: number | string, lang: Lang) => (lang === "bn" ? toBnDigits(String(n)) : String(n));

const takaFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Whole Taka with South-Asian grouping: 1120 → "৳১,১২০" (bn) / "৳1,120" (en). */
export const formatTaka = (amount: number, lang: Lang) => {
  const s = takaFormat.format(Math.round(amount));
  return `৳${lang === "bn" ? toBnDigits(s) : s}`;
};

/** Bangla digits → Latin, so "০১৭…" validates like "017…". */
export const toLatinDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));

/** Bangladeshi mobile: 01XXXXXXXXX, optional +88 / 88 prefix. */
export const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
