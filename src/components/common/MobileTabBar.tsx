import { NavLink } from "react-router-dom";
import { Heart, House, ShoppingBag, Store } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "./BrandIcons";
import { whatsappLink } from "@/constants/site";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useCartItems, useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";

const item = "relative flex flex-1 flex-col items-center justify-center gap-1 pt-2 pb-1.5 text-[11.5px] font-semibold transition-colors";
const tabClass = ({ isActive }: { isActive: boolean }) => cn(item, isActive ? "text-brand" : "text-muted");

const Badge = ({ children, tone }: { children: ReactNode; tone: "gold" | "red" }) => (
  <span
    className={cn(
      "absolute -top-1.5 left-[calc(50%+6px)] flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-[10.5px] font-bold",
      tone === "gold" ? "bg-gold text-[#2b1f04]" : "bg-danger text-white"
    )}
  >
    {children}
  </span>
);

/** Phone-only bottom navigation: thumb-reachable home, shop, wishlist, cart and WhatsApp. */
const MobileTabBar = () => {
  const { t, n } = useT();
  const { count } = useCartItems();
  const wish = useWishlistStore((s) => s.ids.length);
  const openDrawer = useCartStore((s) => s.openDrawer);

  return (
    <nav
      aria-label={t({ bn: "নিচের মেনু", en: "Bottom menu" })}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-nav pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(11,77,44,.08)] backdrop-blur-[14px] md:hidden"
    >
      <div className="mx-auto flex max-w-lg">
        <NavLink to="/" end className={tabClass}>
          <House size={21} />
          {t({ bn: "হোম", en: "Home" })}
        </NavLink>
        <NavLink to="/shop" className={tabClass}>
          <Store size={21} />
          {t({ bn: "পণ্য", en: "Shop" })}
        </NavLink>
        <NavLink to="/wishlist" className={tabClass}>
          <span className="relative">
            <Heart size={21} />
          </span>
          {wish > 0 && <Badge tone="red">{n(wish)}</Badge>}
          {t({ bn: "উইশলিস্ট", en: "Wishlist" })}
        </NavLink>
        <button type="button" onClick={openDrawer} className={cn(item, "text-muted")}>
          <ShoppingBag size={21} />
          {count > 0 && <Badge tone="gold">{n(count > 99 ? "99+" : count)}</Badge>}
          {t({ bn: "কার্ট", en: "Cart" })}
        </button>
        <a href={whatsappLink(t({ bn: "আসসালামু আলাইকুম, আমি খামার কুঞ্জ থেকে অর্ডার করতে চাই।", en: "Hello, I'd like to order from Khamar Kunjo." }))} target="_blank" rel="noreferrer" className={cn(item, "text-whatsapp")}>
          <WhatsAppIcon size={21} />
          {t({ bn: "অর্ডার", en: "Order" })}
        </a>
      </div>
    </nav>
  );
};

export default MobileTabBar;
