import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { categoryLabel, type Product } from "@/constants/products";
import { useT } from "@/lib/i18n";
import { useCartStore } from "@/stores/cartStore";
import WishlistButton from "./WishlistButton";

/** Catalogue card: photo, name, from-price and a quick add (first weight option). */
const ProductCard = ({ product }: { product: Product }) => {
  const { t, taka } = useT();
  const add = useCartStore((s) => s.add);
  const first = product.variants[0];
  const many = product.variants.length > 1;

  const quickAdd = () => {
    add(product.id, 0);
    toast.success(t({ bn: "কার্টে যোগ হয়েছে", en: "Added to cart" }), { description: `${t(product.name)} — ${t(first.label)}` });
  };

  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      <div className="relative">
        <Link to={`/products/${product.id}`} className="block aspect-[4/3] overflow-hidden bg-surface2" tabIndex={-1} aria-hidden="true">
          <img src={product.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </Link>
        {product.badge && <span className="pill pointer-events-none absolute top-2 left-2 bg-gold px-2 py-0.5 text-[10.5px] text-[#2b1f04] shadow-sm sm:top-3 sm:left-3 sm:px-2.75 sm:py-1 sm:text-xs">{t(product.badge)}</span>}
        <WishlistButton productId={product.id} className="absolute top-2 right-2 size-8.5 sm:top-3 sm:right-3 sm:size-10" />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:gap-1.5 sm:p-4.5">
        <span className="text-[11.5px] font-bold tracking-wide text-gold sm:text-[12.5px]">{t(categoryLabel(product.category))}</span>
        <h3 className="m-0 line-clamp-2 text-[14.5px] leading-snug font-bold text-ink sm:text-[17.5px]">
          <Link to={`/products/${product.id}`} className="hover:text-brand">
            {t(product.name)}
          </Link>
        </h3>
        <p className="m-0 hidden text-[14.5px] leading-relaxed text-muted sm:block">{t(product.short)}</p>
        <div className="mt-auto flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pt-3">
          <div className="leading-tight">
            <div className="text-[11.5px] text-soft sm:text-[12.5px]">
              {t(first.label)}
              {many && t({ bn: " থেকে", en: " · from" })}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[17px] font-bold text-ink sm:text-xl">{taka(first.price)}</span>
              {first.oldPrice && <s className="text-xs text-soft sm:text-sm">{taka(first.oldPrice)}</s>}
            </div>
          </div>
          <button type="button" onClick={quickAdd} className="btn btn-primary w-full px-4 py-2.25 text-[13.5px] sm:w-auto sm:py-2.5 sm:text-[14px]" aria-label={`${t({ bn: "কার্টে যোগ করুন", en: "Add to cart" })}: ${t(product.name)}`}>
            <Plus size={17} />
            {t({ bn: "কার্টে", en: "Add" })}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
