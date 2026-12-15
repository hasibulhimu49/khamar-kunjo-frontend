import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "@/stores/wishlistStore";

const WishlistNavButton = ({ className }: { className?: string }) => {
  const count = useWishlistStore((s) => s.ids.length);
  const { t, n } = useT();
  const label = t({ bn: `উইশলিস্ট — ${n(count)}টি পণ্য`, en: `Wishlist — ${count} item${count === 1 ? "" : "s"}` });
  return (
    <Link to="/wishlist" className={cn("icon-btn", className)} aria-label={label} title={label}>
      <Heart size={20} />
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold text-white">
          {n(count > 99 ? "99+" : count)}
        </span>
      )}
    </Link>
  );
};

export default WishlistNavButton;
