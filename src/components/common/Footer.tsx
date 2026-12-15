import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { FacebookIcon, WhatsAppIcon } from "./BrandIcons";
import { CATEGORIES } from "@/constants/products";
import { SITE, prettyPhone, whatsappLink } from "@/constants/site";
import { useT } from "@/lib/i18n";

const footerLink = "text-[14.5px] text-[#b9cfc0] transition-colors hover:text-gold-light";

const Footer = () => {
  const { t, n } = useT();
  const year = n(new Date().getFullYear());
  return (
    <footer className="bg-forest-night pt-12 pb-8 text-[#b9cfc0] sm:pt-14 sm:pb-10">
      <div className="container-site">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-b border-white/10 pb-9 sm:pb-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <Logo onDark size="lg" />
            <p className="m-0 max-w-[36ch] text-[14.5px] leading-relaxed">{t(SITE.bio)}</p>
            <div className="flex gap-2">
              <a href={SITE.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex size-10 items-center justify-center rounded-full bg-white/8 text-white transition-colors hover:bg-[#1877f2]">
                <FacebookIcon size={18} />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex size-10 items-center justify-center rounded-full bg-white/8 text-white transition-colors hover:bg-whatsapp">
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <nav aria-label={t({ bn: "পণ্য", en: "Products" })} className="flex flex-col gap-2.5">
            <div className="mb-1 text-[13px] font-bold tracking-[0.12em] text-gold-light">{t({ bn: "পণ্য", en: "PRODUCTS" })}</div>
            {CATEGORIES.slice(0, 5).map((c) => (
              <Link key={c.id} to={`/shop?cat=${c.id}`} className={footerLink}>
                {t(c.label)}
              </Link>
            ))}
          </nav>

          <nav aria-label={t({ bn: "খামার কুঞ্জ", en: "Company" })} className="flex flex-col gap-2.5">
            <div className="mb-1 text-[13px] font-bold tracking-[0.12em] text-gold-light">{t({ bn: "খামার কুঞ্জ", en: "COMPANY" })}</div>
            <Link to="/about" className={footerLink}>{t({ bn: "আমাদের গল্প", en: "Our story" })}</Link>
            <Link to="/gur" className={footerLink}>{t({ bn: "গুড় যেভাবে তৈরি হয়", en: "How our gur is made" })}</Link>
            <Link to="/wholesale" className={footerLink}>{t({ bn: "পাইকারি অর্ডার", en: "Wholesale orders" })}</Link>
            <Link to="/contact#faq" className={footerLink}>{t({ bn: "সাধারণ প্রশ্ন", en: "FAQ" })}</Link>
          </nav>

          <div className="col-span-2 flex flex-col gap-3 lg:col-span-1">
            <div className="mb-1 text-[13px] font-bold tracking-[0.12em] text-gold-light">{t({ bn: "যোগাযোগ", en: "CONTACT" })}</div>
            {[SITE.phone, SITE.phoneAlt].map((p) => (
              <a key={p} href={`tel:${p}`} className="flex items-center gap-2.5 text-[15px] font-semibold text-white hover:text-gold-light">
                <Phone size={16} className="text-gold-light" />
                {n(prettyPhone(p))}
              </a>
            ))}
            <p className="m-0 flex items-start gap-2.5 text-[14.5px] leading-relaxed">
              <MapPin size={16} className="mt-1 flex-none text-gold-light" />
              {t({ bn: "সারা বাংলাদেশে হোম ডেলিভারি", en: "Home delivery across Bangladesh" })}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[13px] text-[#8ea596]">
          <span>
            © {year} {t(SITE.name)}। {t({ bn: "সর্বস্বত্ব সংরক্ষিত।", en: "All rights reserved." })}
          </span>
          <span>{t(SITE.tagline)}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
