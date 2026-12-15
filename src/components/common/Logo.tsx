import { Link } from "react-router-dom";
import { useT } from "@/lib/i18n";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  onDark?: boolean;
  size?: "md" | "lg";
  className?: string;
}

/** Round seal + bilingual wordmark, linking home. */
const Logo = ({ onDark = false, size = "md", className }: LogoProps) => {
  const { t } = useT();
  return (
    <Link to="/" aria-label={t({ bn: "খামার কুঞ্জ — হোম", en: "Khamar Kunjo — home" })} className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <img
        src="/img/logo.jpg"
        alt=""
        width={52}
        height={52}
        className={cn("flex-none rounded-full ring-1 ring-gold/40", size === "lg" ? "size-14" : "size-11 max-[399px]:size-10")}
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={cn("font-display font-bold whitespace-nowrap", size === "lg" ? "text-[24px]" : "text-[20px]", onDark ? "text-white" : "text-ink")}>
          {SITE.name.bn}
        </span>
        <span className={cn("mt-1 font-display text-[11px] font-bold tracking-[0.24em] whitespace-nowrap", onDark ? "text-gold-light" : "text-gold")}>
          KHAMAR KUNJO
        </span>
      </span>
    </Link>
  );
};

export default Logo;
