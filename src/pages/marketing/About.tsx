import { Link } from "react-router-dom";
import { HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import HeroBand from "@/components/common/HeroBand";
import SectionHeading from "@/components/common/SectionHeading";
import PromiseStrip from "@/components/home/PromiseStrip";
import WholesaleCta from "@/components/home/WholesaleCta";
import { SITE } from "@/constants/site";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";

const VALUES = [
  {
    Icon: Leaf,
    title: { bn: "প্রকৃতির কাছাকাছি", en: "Close to nature" },
    text: { bn: "যা প্রকৃতি দেয়, ঠিক তা-ই — কোনো কৃত্রিম রং, চিনি বা প্রিজারভেটিভ ছাড়া।", en: "Exactly what nature gives — no artificial colour, sugar or preservatives." },
  },
  {
    Icon: HeartHandshake,
    title: { bn: "গ্রামের মানুষের পাশে", en: "Beside rural producers" },
    text: { bn: "গাছি, মৌয়াল ও কৃষকদের কাছ থেকে ন্যায্য দামে সরাসরি সংগ্রহ।", en: "We buy directly, at fair prices, from gachhis, honey hunters and farmers." },
  },
  {
    Icon: ShieldCheck,
    title: { bn: "বিশ্বাসের নিশ্চয়তা", en: "Trust, guaranteed" },
    text: { bn: "পণ্য পছন্দ না হলে পরিবর্তন বা টাকা ফেরত — কোনো প্রশ্ন ছাড়া।", en: "Not happy? We replace it or refund you — no questions asked." },
  },
];

const About = () => {
  usePageTitle({ bn: "আমাদের গল্প", en: "Our story" });
  const { t } = useT();
  return (
    <>
      <HeroBand image="/img/hero.jpg" className="py-16 sm:py-22">
        <img src="/img/logo.jpg" alt="" className="mx-auto size-24 rounded-full border-4 border-gold/50" />
        <h1 className="m-0 font-display text-[clamp(34px,5vw,58px)] leading-tight font-bold">
          {t({ bn: "আমাদের", en: "Our" })} <span className="text-grad-hero">{t({ bn: "গল্প", en: "story" })}</span>
        </h1>
        <p className="m-0 text-lg text-[#d3e3d8]">{t(SITE.tagline)}</p>
      </HeroBand>

      <section className="container-site grid items-center gap-12 py-16 sm:py-22 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <SectionHeading align="left" eyebrow={t({ bn: "খামার কুঞ্জ কেন", en: "WHY KHAMAR KUNJO" })} title={t({ bn: "শহরে বসে", en: "Village-pure food," })} highlight={t({ bn: "গ্রামের খাঁটি স্বাদ", en: "in the city" })} />
          <p className="m-0 text-[16.5px] leading-relaxed text-muted">
            {t({
              bn: "বাজারে খাঁটি গুড়, মধু বা ঘি খুঁজে পাওয়া এখন কঠিন। ভেজালের ভিড়ে আসল স্বাদটাই হারিয়ে যাচ্ছে। সেই হারানো স্বাদ ফিরিয়ে আনতেই খামার কুঞ্জের যাত্রা — নিজস্ব খামার আর গ্রামের বিশ্বস্ত উৎপাদকদের হাত ধরে।",
              en: "Finding pure gur, honey or ghee in the market has become hard — the real taste is getting lost among adulterated goods. Khamar Kunjo started to bring that taste back, together with our own farm and trusted village producers.",
            })}
          </p>
          <p className="m-0 text-[16.5px] leading-relaxed text-muted">
            {t({
              bn: "আমরা যা বিক্রি করি, তা নিজেরাও খাই। প্রতিটি পণ্য আমরা নিজেরা দেখে, চেখে তারপর আপনার কাছে পাঠাই।",
              en: "We eat what we sell. Every product is checked and tasted by us before it is sent to you.",
            })}
          </p>
          <Link to="/shop" className="btn btn-primary mt-2 w-max px-7 py-3.5 text-base">
            {t({ bn: "আমাদের পণ্য দেখুন", en: "See our products" })}
          </Link>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-line shadow-pop">
          <img src="/img/banner-products.jpg" alt={t({ bn: "খামার কুঞ্জের পণ্য — মধু, খেজুর, ঘি, বাদাম, মাছ ও পেঁপে", en: "Khamar Kunjo products — honey, dates, ghee, nuts, fish and papaya" })} className="aspect-[4/3] w-full object-cover" />
        </div>
      </section>

      <section className="bg-surface2 py-16 sm:py-22">
        <div className="container-site">
          <SectionHeading eyebrow={t({ bn: "আমাদের মূল্যবোধ", en: "WHAT WE STAND FOR" })} title={t({ bn: "যে তিনটি", en: "Three things" })} highlight={t({ bn: "কথা আমরা মানি", en: "we never bend on" })} className="mb-11" />
          <div className="grid gap-5 md:grid-cols-3">
            {VALUES.map(({ Icon, title, text }) => (
              <div key={title.en} className="card card-hover p-7">
                <span className="bg-grad-brand flex size-13 items-center justify-center rounded-[15px] text-gold-light">
                  <Icon size={25} />
                </span>
                <h3 className="mt-4 mb-2 text-lg font-bold">{t(title)}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-muted">{t(text)}</p>
              </div>
            ))}
          </div>
          <PromiseStrip className="mt-10" />
        </div>
      </section>

      <WholesaleCta />
    </>
  );
};

export default About;
