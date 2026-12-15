import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Banknote, Check, Leaf, ShoppingBag, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/BrandIcons";
import FaqItem from "@/components/common/FaqItem";
import SectionHeading from "@/components/common/SectionHeading";
import GurVideo from "@/components/home/GurVideo";
import ProcessSteps from "@/components/home/ProcessSteps";
import PromiseStrip from "@/components/home/PromiseStrip";
import WholesaleCta from "@/components/home/WholesaleCta";
import ProductCard from "@/components/shop/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/constants/products";
import { FAQS, SITE, whatsappLink } from "@/constants/site";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";

/** One photo per category tile (first product in that category). */
const CATEGORY_TILES = CATEGORIES.map((c) => ({ ...c, image: PRODUCTS.find((p) => p.category === c.id)?.image ?? "/img/logo.jpg" }));

const Home = () => {
  usePageTitle();
  const { t } = useT();
  const featured = PRODUCTS.filter((p) => p.featured);

  const heroChips = [
    { Icon: Leaf, label: t({ bn: "১০০% প্রাকৃতিক", en: "100% natural" }) },
    { Icon: Truck, label: t({ bn: "সারাদেশে ডেলিভারি", en: "Nationwide delivery" }) },
    { Icon: Banknote, label: t({ bn: "ক্যাশ অন ডেলিভারি", en: "Cash on delivery" }) },
  ];

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero-band px-4.5 pt-9 pb-32 sm:px-6 sm:pt-20 sm:pb-36 lg:pt-24">
        <div className="absolute -inset-6 z-0 scale-[1.04] blur-[5px]">
          <img src="/img/hero.jpg" alt="" className="h-full w-full object-cover object-bottom" />
        </div>
        <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(100deg,rgba(4,31,18,.94)_0%,rgba(6,48,27,.86)_48%,rgba(6,48,27,.55)_100%)]" />
        <div className="hero-glow z-0" />

        <div className="relative z-1 mx-auto grid max-w-310 items-center gap-10 sm:gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div className="flex animate-fade-up flex-col items-start gap-5 sm:gap-6">
            <div className="eyebrow-dark">
              <Leaf size={15} className="text-gold-light" />
              {t(SITE.tagline)}
            </div>
            <h1 className="m-0 font-display text-[clamp(33px,5.6vw,68px)] leading-[1.18] font-bold text-balance">
              {t({ bn: "খামার থেকে সরাসরি", en: "Straight from the farm" })}
              <br />
              <span className="text-grad-hero">{t({ bn: "আপনার ঘরে।", en: "to your home." })}</span>
            </h1>
            <p className="m-0 max-w-140 text-[16.5px] leading-relaxed sm:text-lg text-pretty text-[#d3e3d8]">
              {t({
                bn: "নিজেদের তত্ত্বাবধানে তৈরি খাঁটি খেজুরের গুড়, চাকের মধু, গাওয়া ঘি, প্রিমিয়াম খেজুর ও দেশি প্রাকৃতিক পণ্য — কোনো ভেজাল ছাড়া।",
                en: "Pure date palm gur made under our own care, comb honey, cow ghee, premium dates and other natural local food — with nothing added.",
              })}
            </p>
            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
              <Link to="/shop" className="btn btn-gold px-4 py-3.5 text-[15px] sm:px-7 sm:text-base">
                <ShoppingBag size={19} />
                {t({ bn: "পণ্য দেখুন", en: "Shop products" })}
              </Link>
              <a href={whatsappLink(t({ bn: "আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।", en: "Hello, I'd like to place an order." }))} target="_blank" rel="noreferrer" className="btn btn-whatsapp px-4 py-3.5 text-[15px] sm:px-6 sm:text-base">
                <WhatsAppIcon size={19} />
                <span className="sm:hidden">{t({ bn: "হোয়াটসঅ্যাপ", en: "WhatsApp" })}</span>
                <span className="max-sm:hidden">{t({ bn: "হোয়াটসঅ্যাপে অর্ডার", en: "Order on WhatsApp" })}</span>
              </a>
            </div>
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 sm:gap-x-6">
              {heroChips.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-1.5 text-[13.5px] font-semibold text-[#e6efe8] sm:gap-2 sm:text-[14.5px]">
                  <Icon size={17} className="text-gold-light" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* product mosaic: tall honey + dates + papaya, with floating gur / trust cards */}
          <div className="relative mx-auto w-full max-w-125">
            {/* soft gold halo behind the photos */}
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(230,207,148,.35),transparent)] blur-2xl" />
            <div className="relative grid h-75 grid-cols-[1.05fr_1fr] grid-rows-2 gap-2.5 min-[420px]:h-85 sm:h-115 sm:gap-3.5">
              <figure className="group relative row-span-2 m-0 overflow-hidden rounded-[22px] shadow-pop ring-1 ring-gold/40 sm:rounded-[30px]">
                <img src="/img/hero/honey-tall.jpg" alt={t({ bn: "খাঁটি প্রাকৃতিক মধু", en: "Pure natural honey" })} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </figure>
              <figure className="group relative m-0 overflow-hidden rounded-[26px] shadow-pop ring-1 ring-gold/40">
                <img src="/img/hero/dates.jpg" alt={t({ bn: "প্রিমিয়াম খেজুর", en: "Premium dates" })} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[13px] font-bold text-forest">{t({ bn: "প্রিমিয়াম খেজুর", en: "Premium dates" })}</figcaption>
              </figure>
              <figure className="group relative m-0 overflow-hidden rounded-[26px] shadow-pop ring-1 ring-gold/40">
                <img src="/img/hero/papaya.jpg" alt={t({ bn: "গাছপাকা দেশি পেঁপে", en: "Tree-ripened papaya" })} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[13px] font-bold text-forest">{t({ bn: "গাছপাকা পেঁপে", en: "Tree-ripened papaya" })}</figcaption>
              </figure>
            </div>

            {/* trust badge */}
            <div className="absolute -top-4 right-2 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-[#13281c] shadow-pop sm:-top-5 sm:-right-4 sm:gap-2.5 sm:px-4 sm:py-3">
              <BadgeCheck size={24} className="flex-none text-leaf" />
              <div className="leading-tight">
                <div className="text-[13.5px] font-bold sm:text-[15px]">{t({ bn: "চিনি ও কেমিক্যালমুক্ত", en: "No sugar, no chemicals" })}</div>
                <div className="text-[12.5px] text-[#5b7062] max-sm:hidden">{t({ bn: "নিজস্ব তত্ত্বাবধানে তৈরি", en: "Made under our supervision" })}</div>
              </div>
            </div>

            {/* seasonal gur card */}
            <Link
              to="/products/patali-gur"
              className="absolute -bottom-6 left-2 flex animate-[kk-float_7s_ease-in-out_infinite] items-center gap-2.5 rounded-[20px] bg-white p-2 pr-4 sm:-bottom-7 sm:-left-8 sm:gap-3 sm:rounded-[22px] sm:p-2.5 sm:pr-5 text-[#13281c] shadow-pop transition-colors hover:bg-gold-100"
            >
              <img src="/img/hero/gur-thumb.jpg" alt="" className="size-12 rounded-xl object-cover sm:size-16 sm:rounded-2xl" />
              <span className="leading-tight">
                <span className="mb-1 inline-block rounded-full bg-jaggery px-2 py-0.5 text-[11px] font-bold text-white">{t({ bn: "নতুন মৌসুম", en: "New season" })}</span>
                <span className="block text-[14px] font-bold sm:text-[15px]">{t({ bn: "খেজুরের পাটালি গুড়", en: "Date palm patali gur" })}</span>
                <span className="block text-[12.5px] text-[#5b7062]">{t({ bn: "অর্ডার করুন →", en: "Order now →" })}</span>
              </span>
            </Link>

            <img src="/img/logo.jpg" alt="" className="absolute -right-5 -bottom-7 size-22 max-sm:hidden rounded-full border-4 border-white shadow-pop dark:border-forest-deep" />
          </div>
        </div>
      </section>

      {/* ---------------- Promises ---------------- */}
      <div className="container-site relative z-2 -mt-22">
        <PromiseStrip />
      </div>

      {/* ---------------- Categories ---------------- */}
      <section className="py-12 sm:py-22">
        <div className="container-site">
          <SectionHeading
            eyebrow={t({ bn: "ক্যাটাগরি", en: "CATEGORIES" })}
            title={t({ bn: "প্রকৃতির সেরা", en: "Nature's best," })}
            highlight={t({ bn: "এক জায়গায়", en: "in one place" })}
            className="mb-7 sm:mb-10"
          />
          <ul className="-mx-4.5 my-0 flex list-none snap-x scroll-px-4.5 gap-3 overflow-x-auto px-4.5 pt-1 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-7">
            {CATEGORY_TILES.map((c) => (
              <li key={c.id} className="w-24 flex-none snap-start sm:w-auto">
                <Link to={`/shop?cat=${c.id}`} className="group card card-hover flex h-full flex-col items-center gap-2 px-2 py-3 text-center sm:gap-3 sm:p-4">
                  <span className="size-15 overflow-hidden rounded-full ring-2 ring-gold/50 ring-offset-2 ring-offset-surface sm:size-20">
                    <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="text-[13px] leading-tight font-bold text-ink group-hover:text-brand sm:text-[15px]">{t(c.label)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Featured products ---------------- */}
      <section className="pb-12 sm:pb-22">
        <div className="container-site">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-9 sm:gap-5">
            <SectionHeading
              align="left"
              eyebrow={t({ bn: "জনপ্রিয় পণ্য", en: "BEST SELLERS" })}
              title={t({ bn: "সবাই যা", en: "What everyone" })}
              highlight={t({ bn: "বারবার কিনছে", en: "keeps reordering" })}
            />
            <Link to="/shop" className="btn btn-outline px-4 py-2.5 text-[14px] sm:px-5 sm:py-3 sm:text-[15px]">
              {t({ bn: "সব পণ্য দেখুন", en: "See all products" })}
              <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Gur spotlight ---------------- */}
      <section className="relative overflow-hidden bg-page-soft py-12 sm:py-22">
        <div className="orb-backdrop" />
        <div className="container-site relative grid items-center gap-9 sm:gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <GurVideo className="order-2 lg:order-1" />
          <div className="order-1 flex flex-col items-start gap-5 lg:order-2">
            <div className="eyebrow">
              <Leaf size={15} />
              {t({ bn: "শীতের বিশেষ", en: "WINTER SPECIAL" })}
            </div>
            <h2 className="m-0 font-display text-[clamp(32px,4.4vw,52px)] leading-[1.15] font-bold text-jaggery">
              {t({ bn: "খেজুরের গুড়", en: "Date palm gur" })}
            </h2>
            <p className="m-0 text-xl font-semibold text-ink">
              {t({ bn: "নিজেদের তত্ত্বাবধানে রস সংগ্রহ ও প্রস্তুত", en: "Sap collected and cooked under our own supervision" })}
            </p>
            <p className="m-0 max-w-150 text-[16.5px] leading-relaxed text-muted">
              {t({
                bn: "শীত এলেই খামার কুঞ্জের গাছিরা ভোরের আগে খেজুর গাছে উঠে রস নামান। সেই টাটকা রস মাটির চুলায় জ্বাল দিয়ে তৈরি হয় দানাদার ঝোলা গুড় আর সুগন্ধি পাটালি — যেমনটা গ্রামের বাড়িতে পাওয়া যেত।",
                en: "Every winter our gachhis climb the palms before dawn to bring down the sap. That fresh sap is cooked over clay ovens into grainy jhola gur and fragrant patali — just like it used to be back home in the village.",
              })}
            </p>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {[
                t({ bn: "খুচরা ও পাইকারি বিক্রয়", en: "Retail and wholesale" }),
                t({ bn: "সারাদেশে হোম ডেলিভারি", en: "Home delivery nationwide" }),
                t({ bn: "চিনি, হাইড্রোজ ও রং ছাড়া", en: "No sugar, hydros or colouring" }),
              ].map((x) => (
                <li key={x} className="flex items-center gap-3 text-[16px] font-semibold text-ink">
                  <span className="flex size-6 items-center justify-center rounded-full bg-forest text-white">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-2 grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:gap-3">
              <Link to="/products/patali-gur" className="btn btn-primary px-4 py-3.5 text-[15px] sm:px-7 sm:text-base">
                {t({ bn: "পাটালি গুড় কিনুন", en: "Buy patali gur" })}
              </Link>
              <Link to="/gur" className="btn btn-outline px-4 py-3.5 text-[15px] sm:px-6 sm:text-base">
                {t({ bn: "গুড়ের গল্প পড়ুন", en: "Read the gur story" })}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps />

      <WholesaleCta />

      {/* ---------------- FAQ ---------------- */}
      <section className="pb-14 sm:pb-20">
        <div className="container-site max-w-215">
          <SectionHeading eyebrow={t({ bn: "প্রশ্ন ও উত্তর", en: "FAQ" })} title={t({ bn: "আপনার", en: "Your questions," })} highlight={t({ bn: "প্রশ্নের উত্তর", en: "answered" })} className="mb-9" />
          <div className="flex flex-col gap-3">
            {FAQS.slice(0, 4).map((f, i) => (
              <FaqItem key={f.q.en} q={t(f.q)} a={t(f.a)} defaultOpen={i === 0} />
            ))}
          </div>
          <div className="mt-7 text-center">
            <Link to="/contact#faq" className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">
              {t({ bn: "আরও প্রশ্ন দেখুন", en: "See more questions" })}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
