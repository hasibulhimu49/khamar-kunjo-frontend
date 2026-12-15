import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Banknote, Check, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/common/BrandIcons";
import ProductCard from "@/components/shop/ProductCard";
import QtyStepper from "@/components/shop/QtyStepper";
import WishlistButton from "@/components/shop/WishlistButton";
import { categoryLabel, findProduct, PRODUCTS } from "@/constants/products";
import { SITE, whatsappLink } from "@/constants/site";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";
import NotFound from "@/pages/NotFound";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cartStore";

const ProductDetail = () => {
  const { id = "" } = useParams();
  const product = findProduct(id);
  return product ? <ProductView key={product.id} id={product.id} /> : <NotFound />;
};

/** Keyed by id so the chosen weight / qty reset when moving to another product. */
const ProductView = ({ id }: { id: string }) => {
  const product = findProduct(id)!;
  usePageTitle(product.name);
  const { t, taka, n } = useT();
  const add = useCartStore((s) => s.add);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const [variant, setVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const photos = [product.image, ...(product.gallery ?? [])];
  // show the sticky phone bar once the main buy row has scrolled above the viewport
  const buyRef = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [photo, setPhoto] = useState(photos[0]);
  const v = product.variants[variant];
  const related = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.featured)).slice(0, 4);

  const addToCart = () => {
    add(product.id, variant, qty);
    toast.success(t({ bn: "কার্টে যোগ হয়েছে", en: "Added to cart" }), {
      description: `${t(product.name)} — ${t(v.label)} × ${n(qty)}`,
      action: { label: t({ bn: "কার্ট দেখুন", en: "View cart" }), onClick: openDrawer },
    });
  };

  const orderText = `আসসালামু আলাইকুম, আমি অর্ডার করতে চাই:\n${product.name.bn} (${v.label.bn}) × ${qty} = ৳${v.price * qty}`;

  return (
    <>
      <div className="container-site pt-6">
        <nav aria-label={t({ bn: "অবস্থান", en: "Breadcrumb" })} className="flex flex-wrap items-center gap-2 text-[14px] text-soft">
          <Link to="/shop" className="inline-flex items-center gap-1.5 font-semibold hover:text-brand">
            <ArrowLeft size={16} />
            {t({ bn: "সব পণ্য", en: "Shop" })}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/shop?cat=${product.category}`} className="hover:text-brand">
            {t(categoryLabel(product.category))}
          </Link>
        </nav>
      </div>

      <section className="container-site grid gap-7 py-5 sm:gap-10 sm:py-8 lg:grid-cols-2 lg:gap-14 lg:py-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-[26px] border border-line bg-surface2 shadow-card">
            <img key={photo} src={photo} alt={t(product.name)} className="aspect-[4/3] w-full animate-fade-up object-cover" />
            {product.badge && <span className="pill absolute top-4 left-4 bg-gold text-sm text-[#2b1f04]">{t(product.badge)}</span>}
          </div>
          {photos.length > 1 && (
            <div className="mt-3 flex gap-3" role="group" aria-label={t({ bn: "ছবি", en: "Photos" })}>
              {photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setPhoto(src)}
                  aria-pressed={photo === src}
                  aria-label={t({ bn: `ছবি ${n(i + 1)}`, en: `Photo ${i + 1}` })}
                  className="size-20 overflow-hidden rounded-2xl border-2 border-transparent opacity-70 transition-all hover:opacity-100 aria-pressed:border-leaf aria-pressed:opacity-100"
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          <div>
            <span className="text-sm font-bold tracking-wide text-gold">{t(categoryLabel(product.category))}</span>
            <h1 className="mt-1.5 mb-2 font-display text-[clamp(28px,3.6vw,42px)] leading-tight font-bold text-ink">{t(product.name)}</h1>
            <p className="m-0 text-[16px] text-muted sm:text-lg">{t(product.short)}</p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-ink">{taka(v.price)}</span>
            {v.oldPrice && (
              <>
                <s className="text-lg text-soft">{taka(v.oldPrice)}</s>
                <span className="pill bg-chip text-brand">
                  {t({ bn: `${n(Math.round(((v.oldPrice - v.price) / v.oldPrice) * 100))}% ছাড়`, en: `${Math.round(((v.oldPrice - v.price) / v.oldPrice) * 100)}% off` })}
                </span>
              </>
            )}
          </div>

          <div>
            <div className="field-label" id="weight-label">
              {t({ bn: "পরিমাণ বেছে নিন", en: "Choose a size" })}
            </div>
            <div role="group" aria-labelledby="weight-label" className="flex flex-wrap gap-2">
              {product.variants.map((opt, i) => (
                <button key={opt.label.en} type="button" className="option-chip" aria-pressed={variant === i} onClick={() => setVariant(i)}>
                  {t(opt.label)} · {taka(opt.price)}
                </button>
              ))}
            </div>
          </div>

          <div ref={buyRef} className="flex flex-wrap items-center gap-3">
            <QtyStepper value={qty} onChange={setQty} />
            <button type="button" onClick={addToCart} className="btn btn-primary flex-1 px-7 py-3.5 text-base sm:flex-none">
              <ShoppingBag size={19} />
              {t({ bn: "কার্টে যোগ করুন", en: "Add to cart" })}
            </button>
            <a href={whatsappLink(orderText)} target="_blank" rel="noreferrer" className="btn btn-whatsapp flex-1 px-6 py-3.5 text-base sm:flex-none">
              <WhatsAppIcon size={19} />
              {t({ bn: "সরাসরি অর্ডার", en: "Order directly" })}
            </a>
            <WishlistButton productId={product.id} variant="inline" />
          </div>

          <div className="gold-rule my-1" />

          <p className="m-0 text-[16.5px] leading-relaxed text-ink">{t(product.description)}</p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {product.highlights.map((h) => (
              <li key={h.en} className="flex items-center gap-3 text-[15.5px] font-semibold">
                <span className="flex size-6 flex-none items-center justify-center rounded-full bg-chip text-brand">
                  <Check size={14} strokeWidth={3} />
                </span>
                {t(h)}
              </li>
            ))}
          </ul>

          <ul className="m-0 grid list-none grid-cols-1 gap-3 rounded-[20px] border border-line bg-surface2 p-4 sm:grid-cols-3">
            {[
              { Icon: Truck, title: t({ bn: "সারাদেশে ডেলিভারি", en: "Nationwide delivery" }), sub: t({ bn: `ঢাকায় ${taka(SITE.delivery.insideDhaka)}`, en: `Dhaka ${taka(SITE.delivery.insideDhaka)}` }) },
              { Icon: Banknote, title: t({ bn: "ক্যাশ অন ডেলিভারি", en: "Cash on delivery" }), sub: t({ bn: "হাতে পেয়ে টাকা দিন", en: "Pay when it arrives" }) },
              { Icon: ShieldCheck, title: t({ bn: "মানের নিশ্চয়তা", en: "Quality promise" }), sub: t({ bn: "সমস্যা হলে পরিবর্তন", en: "Replaced if not right" }) },
            ].map(({ Icon, title, sub }) => (
              <li key={title} className="flex items-center gap-3">
                <Icon size={22} className="flex-none text-brand" />
                <div className="leading-tight">
                  <div className="text-[14px] font-bold">{title}</div>
                  <div className="text-[12.5px] text-soft">{sub}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* phones: once the main buy buttons scroll away, keep price + add to cart within thumb reach */}
      <div
        aria-hidden={!showBar}
        className={cn(
          "fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-40 border-t border-line bg-surface/95 px-4 py-2.5 shadow-[0_-8px_24px_rgba(11,77,44,.1)] backdrop-blur transition-transform duration-300 md:hidden",
          showBar ? "translate-y-0" : "pointer-events-none translate-y-[160%]"
        )}
      >
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-[13px] text-soft">
              {t(v.label)} × {n(qty)}
            </div>
            <div className="text-lg font-bold">{taka(v.price * qty)}</div>
          </div>
          <a href={whatsappLink(orderText)} target="_blank" rel="noreferrer" tabIndex={showBar ? 0 : -1} aria-label={t({ bn: "সরাসরি অর্ডার", en: "Order directly" })} className="btn btn-whatsapp size-11 flex-none p-0">
            <WhatsAppIcon size={20} />
          </a>
          <button type="button" onClick={addToCart} tabIndex={showBar ? 0 : -1} className="btn btn-primary px-5 py-3 text-[15px]">
            <ShoppingBag size={18} />
            {t({ bn: "কার্টে যোগ করুন", en: "Add to cart" })}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-site pb-24 md:pb-20">
          <h2 className="mb-4 font-display text-[clamp(24px,3vw,32px)] font-bold sm:mb-6">{t({ bn: "আরও দেখুন", en: "You may also like" })}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default ProductDetail;
