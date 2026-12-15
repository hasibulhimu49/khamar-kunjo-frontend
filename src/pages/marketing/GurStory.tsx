import { Link } from "react-router-dom";
import { Check, Droplets, Flame, Leaf, X } from "lucide-react";
import HeroBand from "@/components/common/HeroBand";
import SectionHeading from "@/components/common/SectionHeading";
import GurVideo from "@/components/home/GurVideo";
import ProcessSteps from "@/components/home/ProcessSteps";
import WholesaleCta from "@/components/home/WholesaleCta";
import ProductCard from "@/components/shop/ProductCard";
import { PRODUCTS } from "@/constants/products";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";

const PURE = [
  { bn: "রং গাঢ় লালচে-বাদামি, চকচকে নয়", en: "Deep reddish-brown, not shiny" },
  { bn: "ভাঙলে ভেতরে দানাদার ও নরম", en: "Grainy and soft inside when broken" },
  { bn: "খেজুর রসের মিষ্টি ঘ্রাণ", en: "Sweet smell of date palm sap" },
  { bn: "মুখে দিলে সহজে গলে যায়", en: "Melts easily in the mouth" },
];
const FAKE = [
  { bn: "অতিরিক্ত হলুদ বা উজ্জ্বল রং (হাইড্রোজ)", en: "Too yellow or bright (hydros)" },
  { bn: "শক্ত, চিনির মতো ক্রিস্টাল", en: "Hard, sugar-like crystals" },
  { bn: "ঘ্রাণ কম, শুধু মিষ্টি", en: "Little aroma, just sweet" },
  { bn: "দাম অস্বাভাবিক কম", en: "Suspiciously cheap" },
];

const GurStory = () => {
  usePageTitle({ bn: "খেজুরের গুড়", en: "Date palm gur" });
  const { t } = useT();
  const gur = PRODUCTS.filter((p) => p.category === "gur");

  return (
    <>
      <HeroBand image="/img/banner-gur.jpg" className="py-16 sm:py-22">
        <div className="eyebrow-dark mx-auto">
          <Leaf size={15} className="text-gold-light" />
          {t({ bn: "শীতের উপহার", en: "A WINTER GIFT" })}
        </div>
        <h1 className="m-0 font-display text-[clamp(36px,5.4vw,64px)] leading-tight font-bold">
          {t({ bn: "খাঁটি", en: "Pure" })} <span className="text-grad-hero">{t({ bn: "খেজুরের গুড়", en: "date palm gur" })}</span>
        </h1>
        <p className="m-0 text-lg text-[#d3e3d8]">{t({ bn: "নিজেদের তত্ত্বাবধানে রস সংগ্রহ ও প্রস্তুত — খুচরা ও পাইকারি বিক্রয়।", en: "Sap collected and cooked under our own supervision — sold retail and wholesale." })}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link to="/products/patali-gur" className="btn btn-gold px-7 py-3.5 text-base">
            {t({ bn: "এখনই অর্ডার করুন", en: "Order now" })}
          </Link>
        </div>
      </HeroBand>

      <section className="container-site grid items-center gap-12 py-16 sm:py-22 lg:grid-cols-[1.2fr_.8fr]">
        <div className="flex flex-col gap-5">
          <SectionHeading align="left" eyebrow={t({ bn: "আমাদের গাছিরা", en: "OUR GACHHIS" })} title={t({ bn: "ভোরের রস,", en: "Dawn sap," })} highlight={t({ bn: "দুপুরের গুড়", en: "noon gur" })} />
          <p className="m-0 text-[16.5px] leading-relaxed text-muted">
            {t({
              bn: "খেজুরের রস খুব তাড়াতাড়ি নষ্ট হয়ে যায়, তাই সূর্য ওঠার আগেই রস নামিয়ে জ্বাল দেওয়া শুরু করতে হয়। আমাদের গাছিরা প্রজন্ম ধরে এই কাজ করছেন। আমরা নিজেরা উপস্থিত থেকে প্রতিটি ব্যাচ তৈরি করি, তাই কোনো চিনি, হাইড্রোজ বা রং মেশানোর সুযোগ থাকে না।",
              en: "Date palm sap spoils quickly, so it has to come down and onto the fire before sunrise. Our gachhis have done this for generations. We are present for every batch, so there's no room for sugar, hydros or colouring.",
            })}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { Icon: Droplets, title: t({ bn: "টাটকা রস", en: "Fresh sap" }), text: t({ bn: "একই দিনের রস দিয়ে তৈরি", en: "Made from same-day sap" }) },
              { Icon: Flame, title: t({ bn: "ধীর জ্বাল", en: "Slow-cooked" }), text: t({ bn: "মাটির চুলায় ঘণ্টার পর ঘণ্টা", en: "Hours over a clay oven" }) },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="card flex items-center gap-3.5 p-4 shadow-none">
                <span className="bg-grad-brand flex size-11 flex-none items-center justify-center rounded-xl text-gold-light">
                  <Icon size={21} />
                </span>
                <div>
                  <div className="font-bold">{title}</div>
                  <div className="text-[14px] text-muted">{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <GurVideo />
      </section>

      <ProcessSteps />

      <section className="container-site py-16 sm:py-22">
        <SectionHeading eyebrow={t({ bn: "চিনে নিন", en: "KNOW THE DIFFERENCE" })} title={t({ bn: "খাঁটি গুড়", en: "How to spot" })} highlight={t({ bn: "চেনার উপায়", en: "pure gur" })} className="mb-10" />
        <div className="mx-auto grid max-w-250 gap-5 md:grid-cols-2">
          {[
            { list: PURE, good: true, title: t({ bn: "খাঁটি গুড়", en: "Pure gur" }) },
            { list: FAKE, good: false, title: t({ bn: "ভেজাল গুড়", en: "Adulterated gur" }) },
          ].map(({ list, good, title }) => (
            <div key={title} className="card p-6">
              <h3 className={`mt-0 mb-4 text-xl font-bold ${good ? "text-brand" : "text-danger"}`}>{title}</h3>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {list.map((x) => (
                  <li key={x.en} className="flex items-start gap-3 text-[15.5px]">
                    <span className={`mt-0.5 flex size-6 flex-none items-center justify-center rounded-full ${good ? "bg-chip text-brand" : "bg-danger/10 text-danger"}`}>
                      {good ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
                    </span>
                    {t(x)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site pb-4">
        <h2 className="mb-6 font-display text-[clamp(24px,3vw,34px)] font-bold">{t({ bn: "আমাদের গুড়", en: "Our gur" })}</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:max-w-200">
          {gur.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <WholesaleCta />
    </>
  );
};

export default GurStory;
