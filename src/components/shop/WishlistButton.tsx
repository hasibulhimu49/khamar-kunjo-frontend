import { Heart } from "lucide-react";
import { toast } from "sonner";
import { findProduct } from "@/constants/products";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useIsWishlisted, useWishlistStore } from "@/stores/wishlistStore";

interface WishlistButtonProps {
  productId: string;
  /** "overlay": round button on a product photo; "inline": square button next to the cart button */
  variant?: "overlay" | "inline";
  className?: string;
}

/** Heart toggle. Filled + red when the product is on the wishlist. */
const WishlistButton = ({ productId, variant = "overlay", className }: WishlistButtonProps) => {
  const on = useIsWishlisted(productId);
  const toggle = useWishlistStore((s) => s.toggle);
  const { t } = useT();
  const name = t(findProduct(productId)?.name ?? { bn: "", en: "" });
  const label = on ? `${t({ bn: "উইশলিস্ট থেকে সরান", en: "Remove from wishlist" })}: ${name}` : `${t({ bn: "উইশলিস্টে রাখুন", en: "Save to wishlist" })}: ${name}`;

  const onClick = () => {
    toggle(productId);
    toast(on ? t({ bn: "উইশলিস্ট থেকে সরানো হয়েছে", en: "Removed from wishlist" }) : t({ bn: "উইশলিস্টে রাখা হয়েছে", en: "Saved to wishlist" }), { description: name });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      title={label}
      className={cn(
        "flex flex-none items-center justify-center transition-all",
        variant === "overlay"
          ? "size-10 rounded-full bg-white/90 text-[#3b4a40] shadow-md backdrop-blur hover:scale-110 hover:text-danger"
          : "icon-btn size-13 rounded-full",
        on && "text-danger",
        className
      )}
    >
      <Heart size={variant === "overlay" ? 18 : 21} fill={on ? "currentColor" : "none"} className={cn(on && "animate-[kk-pop_.3s_ease-out]")} />
    </button>
  );
};

export default WishlistButton;
