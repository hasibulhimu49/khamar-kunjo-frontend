import { Link } from "react-router-dom";
import { Phone, Store } from "lucide-react";
import { SITE, prettyPhone } from "@/constants/site";
import { useT } from "@/lib/i18n";

/** Dark band inviting shops and resellers. */
const WholesaleCta = () => {
  const { t, n } = useT();
  return (
    <section className="container-site py-12 sm:py-20">
      <div className="hero-band rounded-[24px] px-5 py-9 sm:rounded-[28px] sm:px-12 sm:py-12">
        <div className="hero-glow" />
        <div className="relative z-1 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-150">
            <div className="eyebrow-dark">
              <Store size={15} className="text-gold-light" />
              {t({ bn: "খুচরা ও পাইকারি বিক্রয়", en: "RETAIL & WHOLESALE" })}
            </div>
            <h2 className="mt-4 mb-3 font-display text-[clamp(26px,3.4vw,40px)] leading-tight font-bold">
              {t({ bn: "দোকান বা রিসেলার?", en: "Run a shop or resell?" })}{" "}
              <span className="text-grad-hero">{t({ bn: "পাইকারি দামে নিন।", en: "Buy at wholesale prices." })}</span>
            </h2>
            <p className="m-0 text-[15.5px] leading-relaxed text-[#cfe0d4] sm:text-[16.5px]">
              {t({
                bn: "খেজুরের গুড়, মধু, ঘি ও খেজুর — বড় পরিমাণে নিয়মিত সরবরাহ। দোকান, রেস্তোরাঁ, মিষ্টির দোকান ও অনলাইন রিসেলারদের জন্য বিশেষ দাম।",
                en: "Date gur, honey, ghee and dates in bulk with regular supply — special prices for shops, restaurants, sweet makers and online resellers.",
              })}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 min-[420px]:flex-row min-[420px]:flex-wrap sm:gap-3 lg:w-auto">
            <Link to="/wholesale" className="btn btn-gold px-7 py-3.5 text-base">
              {t({ bn: "পাইকারি দাম জানুন", en: "Get wholesale prices" })}
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn btn-ghost-light px-6 py-3.5 text-base">
              <Phone size={18} />
              {n(prettyPhone(SITE.phone))}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WholesaleCta;
