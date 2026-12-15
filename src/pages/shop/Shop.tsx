import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PackageSearch, Search } from "lucide-react";
import HeroBand from "@/components/common/HeroBand";
import ProductCard from "@/components/shop/ProductCard";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/constants/products";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";

type Sort = "popular" | "price-asc" | "price-desc";

const Shop = () => {
  usePageTitle({ bn: "সব পণ্য", en: "Shop" });
  const { t, n } = useT();
  const [params, setParams] = useSearchParams();
  const cat = (CATEGORIES.some((c) => c.id === params.get("cat")) ? params.get("cat") : "all") as CategoryId | "all";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("popular");

  const setCat = (id: CategoryId | "all") => {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("cat");
    else next.set("cat", id);
    setParams(next, { replace: true });
  };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) => (cat === "all" || p.category === cat) && (!q || `${p.name.bn} ${p.name.en} ${p.short.bn} ${p.short.en}`.toLowerCase().includes(q))
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [cat, query, sort]);

  const clear = () => {
    setQuery("");
    setCat("all");
  };

  return (
    <>
      <HeroBand image="/img/banner-products.jpg">
        <div className="eyebrow-dark mx-auto">{t({ bn: "খামার কুঞ্জ শপ", en: "KHAMAR KUNJO SHOP" })}</div>
        <h1 className="m-0 font-display text-[clamp(32px,4.6vw,54px)] leading-tight font-bold">
          {t({ bn: "সব", en: "All" })} <span className="text-grad-hero">{t({ bn: "প্রাকৃতিক পণ্য", en: "natural products" })}</span>
        </h1>
        <p className="m-0 text-[15.5px] text-[#d3e3d8] sm:text-lg">{t({ bn: "নিজস্ব খামার ও গ্রামীণ উৎপাদকদের কাছ থেকে — ভেজালমুক্ত, বাছাই করা।", en: "From our own farm and rural producers — sorted and free of adulteration." })}</p>
      </HeroBand>

      <section className="container-site py-6 sm:py-14">
        <div className="mb-5 flex flex-col gap-3 sm:mb-7 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4.5 flex gap-2 overflow-x-auto px-4.5 pb-1 [scrollbar-width:none] sm:-mx-1 sm:px-1" role="group" aria-label={t({ bn: "ক্যাটাগরি", en: "Categories" })}>
            <button type="button" className="filter-chip" data-active={cat === "all"} aria-pressed={cat === "all"} onClick={() => setCat("all")}>
              {t({ bn: "সব পণ্য", en: "All" })}
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" className="filter-chip" data-active={cat === c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                {t(c.label)}
              </button>
            ))}
          </div>
          <div className="flex gap-2.5 sm:gap-3">
            <label className="relative min-w-0 flex-1 lg:w-64">
              <span className="sr-only">{t({ bn: "পণ্য খুঁজুন", en: "Search products" })}</span>
              <Search size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-soft" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder={t({ bn: "পণ্য খুঁজুন…", en: "Search…" })} className="field pl-10" />
            </label>
            <label className="flex-none">
              <span className="sr-only">{t({ bn: "সাজান", en: "Sort by" })}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field w-31 pr-7 text-[14px] sm:w-auto sm:text-[15px]">
                <option value="popular">{t({ bn: "জনপ্রিয়", en: "Popular" })}</option>
                <option value="price-asc">{t({ bn: "দাম: কম → বেশি", en: "Price: low → high" })}</option>
                <option value="price-desc">{t({ bn: "দাম: বেশি → কম", en: "Price: high → low" })}</option>
              </select>
            </label>
          </div>
        </div>

        <p className="mt-0 mb-4 text-[14px] text-soft sm:mb-5 sm:text-[14.5px]" aria-live="polite">
          {t({ bn: `${n(shown.length)}টি পণ্য পাওয়া গেছে`, en: `${shown.length} product${shown.length === 1 ? "" : "s"} found` })}
        </p>

        {shown.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-[22px] border-2 border-dashed border-line px-6 py-16 text-center">
            <PackageSearch size={40} className="text-soft" />
            <p className="m-0 text-lg font-bold">{t({ bn: "কোনো পণ্য মেলেনি", en: "No products match" })}</p>
            <p className="m-0 text-muted">{t({ bn: "অন্য শব্দে খুঁজুন বা ফিল্টার মুছে দিন।", en: "Try another word or clear the filters." })}</p>
            <button type="button" onClick={clear} className="btn btn-outline mt-2 px-5 py-2.5">
              {t({ bn: "ফিল্টার মুছুন", en: "Clear filters" })}
            </button>
          </div>
        )}
      </section>
    </>
  );
};

export default Shop;
