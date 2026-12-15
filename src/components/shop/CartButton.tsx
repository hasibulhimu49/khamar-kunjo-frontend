import { ShoppingBag } from "lucide-react";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useCartItems, useCartStore } from "@/stores/cartStore";

const CartButton = ({ className }: { className?: string }) => {
  const { count } = useCartItems();
  const openDrawer = useCartStore((s) => s.openDrawer);
  const { t, n } = useT();
  const label = t({ bn: `কার্ট — ${n(count)}টি পণ্য`, en: `Cart — ${count} item${count === 1 ? "" : "s"}` });
  return (
    <button type="button" onClick={openDrawer} className={cn("icon-btn", className)} aria-label={label} title={label}>
      <ShoppingBag size={20} />
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold text-[#2b1f04]">
          {n(count > 99 ? "99+" : count)}
        </span>
      )}
    </button>
  );
};

export default CartButton;
