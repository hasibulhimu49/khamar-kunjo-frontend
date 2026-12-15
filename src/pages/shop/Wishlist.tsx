import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ProductCard from "@/components/shop/ProductCard";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistProducts, useWishlistStore } from "@/stores/wishlistStore";

const Wishlist = () => {
  usePageTitle({ bn: "উইশলিস্ট", en: "Wishlist" });
  const { t, n } = useT();
  const products = useWishlistProducts();
  const clear = useWishlistStore((s) => s.clear);
  const add = useCartStore((s) => s.add);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const addAll = () => {
    products.forEach((p) => add(p.id, 0));
    toast.success(t({ bn: `${n(products.length)}টি পণ্য কার্টে যোগ হয়েছে`, en: `${products.length} products added to cart` }));
    openDrawer();
  };

  return (
    <section className="container-site py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">
            <Heart size={15} />
            {t({ bn: "আপনার পছন্দ", en: "YOUR FAVOURITES" })}
          </div>
          <h1 className="mt-4 mb-1 font-display text-[clamp(28px,3.6vw,40px)] font-bold">{t({ bn: "উইশলিস্ট", en: "Wishlist" })}</h1>
          {products.length > 0 && (
            <p className="m-0 text-muted">{t({ bn: `${n(products.length)}টি পণ্য সংরক্ষিত`, en: `${products.length} saved product${products.length === 1 ? "" : "s"}` })}</p>
          )}
        </div>
        {products.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={clear} className="btn btn-outline px-5 py-3 hover:border-danger! hover:text-danger!">
              <Trash2 size={17} />
              {t({ bn: "সব মুছুন", en: "Clear all" })}
            </button>
            <button type="button" onClick={addAll} className="btn btn-primary px-6 py-3">
              <ShoppingBag size={18} />
              {t({ bn: "সবগুলো কার্টে যোগ করুন", en: "Add all to cart" })}
            </button>
          </div>
        )}
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-[22px] border-2 border-dashed border-line px-6 py-16 text-center">
          <span className="flex size-18 items-center justify-center rounded-full bg-chip text-brand">
            <Heart size={32} />
          </span>
          <p className="m-0 text-lg font-bold">{t({ bn: "উইশলিস্ট এখনো খালি", en: "Your wishlist is empty" })}</p>
          <p className="m-0 max-w-90 text-muted">
            {t({ bn: "পছন্দের পণ্যের ছবিতে ♡ চাপুন — পরে এখান থেকেই সহজে কিনতে পারবেন।", en: "Tap ♡ on any product photo to save it here for later." })}
          </p>
          <Link to="/shop" className="btn btn-primary mt-2 px-6 py-3">
            {t({ bn: "পণ্য দেখুন", en: "Browse products" })}
          </Link>
        </div>
      )}
    </section>
  );
};

export default Wishlist;
