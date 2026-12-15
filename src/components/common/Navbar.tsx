import { useCallback, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, Truck, X } from "lucide-react";
import Logo from "./Logo";
import { LangToggle, ThemeToggle } from "./ThemeLangToggles";
import CartButton from "@/components/shop/CartButton";
import WishlistNavButton from "@/components/shop/WishlistNavButton";
import useFocusTrap from "@/hooks/useFocusTrap";
import { NAV_LINKS } from "@/constants/nav";
import { SITE, prettyPhone } from "@/constants/site";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "whitespace-nowrap rounded-[10px] px-3.5 py-2 text-[15px] transition-colors duration-200",
    isActive ? "bg-chip font-bold text-brand" : "font-semibold text-muted hover:bg-chip hover:text-brand"
  );

/** Thin announcement strip above the navbar. */
const TopBar = () => {
  const { t, n } = useT();
  return (
    <div className="bg-forest-deep text-[13px] text-[#d9e8dd]">
      <div className="container-site flex items-center justify-between gap-4 py-2">
        <p className="m-0 flex min-w-0 items-center gap-2 truncate">
          <Truck size={15} className="flex-none text-gold-light" />
          <span className="truncate">{t({ bn: "সারাদেশে হোম ডেলিভারি • ক্যাশ অন ডেলিভারি", en: "Home delivery across Bangladesh • Cash on delivery" })}</span>
        </p>
        <a href={`tel:${SITE.phone}`} className="hidden flex-none items-center gap-1.5 font-semibold text-white hover:text-gold-light sm:flex">
          <Phone size={14} />
          {n(prettyPhone(SITE.phone))}
        </a>
      </div>
    </div>
  );
};

/** Sticky top navigation. Links collapse into a menu under 1024px. */
const Navbar = () => {
  const { pathname } = useLocation();
  const { t } = useT();
  // the menu remembers which page it was opened on, so navigating closes it
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpenOn(null), []);
  useFocusTrap(navRef, open, close, toggleRef);

  return (
    <>
      <TopBar />
      <nav ref={navRef} aria-label={t({ bn: "প্রধান মেনু", en: "Main" })} className="sticky top-0 z-50 border-b border-line bg-nav backdrop-blur-[14px]">
        <div className="container-site flex items-center gap-3 py-2.5">
          <Logo />

          <div className="ml-auto hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {t(l.label)}
              </NavLink>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <LangToggle className="max-sm:hidden" />
            <ThemeToggle className="max-sm:hidden" />
            <WishlistNavButton className="max-md:hidden" />
            <CartButton className="max-md:hidden" />
            <button
              ref={toggleRef}
              type="button"
              className="icon-btn lg:hidden"
              aria-controls="mobile-menu"
              aria-expanded={open}
              aria-label={open ? t({ bn: "মেনু বন্ধ করুন", en: "Close menu" }) : t({ bn: "মেনু খুলুন", en: "Open menu" })}
              onClick={() => setOpenOn(open ? null : pathname)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div id="mobile-menu" className="border-t border-line bg-surface lg:hidden">
            <div className="container-site flex flex-col gap-1 py-3">
              {NAV_LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                  {t(l.label)}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-line pt-3 sm:hidden">
                <LangToggle />
                <ThemeToggle />
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
