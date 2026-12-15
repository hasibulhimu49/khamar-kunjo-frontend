import { Moon, Sun } from "lucide-react";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";

export const ThemeToggle = ({ className }: { className?: string }) => {
  const theme = useUiStore((s) => s.theme);
  const toggle = useUiStore((s) => s.toggleTheme);
  const { t } = useT();
  const label = theme === "light" ? t({ bn: "ডার্ক মোড চালু করুন", en: "Switch to dark mode" }) : t({ bn: "লাইট মোড চালু করুন", en: "Switch to light mode" });
  return (
    <button type="button" onClick={toggle} className={cn("icon-btn", className)} aria-label={label} title={label}>
      {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
};

/** বাং / EN segmented switch. */
export const LangToggle = ({ className }: { className?: string }) => {
  const lang = useUiStore((s) => s.lang);
  const setLang = useUiStore((s) => s.setLang);
  return (
    <div role="group" aria-label="Language / ভাষা" className={cn("flex h-10.5 flex-none items-center rounded-xl border border-line bg-surface p-1", className)}>
      {(["bn", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "h-full rounded-lg px-2.5 text-[13px] font-bold transition-colors",
            lang === l ? "bg-forest text-white" : "text-muted hover:text-brand"
          )}
        >
          {l === "bn" ? "বাং" : "EN"}
        </button>
      ))}
    </div>
  );
};
