import { useEffect } from "react";
import { useT, type L } from "@/lib/i18n";

/** Sets document.title to "<page> | খামার কুঞ্জ". */
export default function usePageTitle(title?: L) {
  const { t, lang } = useT();
  const text = title ? t(title) : undefined;
  useEffect(() => {
    const brand = lang === "bn" ? "খামার কুঞ্জ" : "Khamar Kunjo";
    document.title = text ? `${text} | ${brand}` : `${brand} — ${lang === "bn" ? "প্রাকৃতিক খাদ্যপণ্য" : "Natural food from our farm"}`;
  }, [text, lang]);
}
