import { Clock, Phone } from "lucide-react";
import { FacebookIcon, WhatsAppIcon } from "@/components/common/BrandIcons";
import FaqItem from "@/components/common/FaqItem";
import HeroBand from "@/components/common/HeroBand";
import SectionHeading from "@/components/common/SectionHeading";
import { FAQS, SITE, prettyPhone, whatsappLink } from "@/constants/site";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";

const Contact = () => {
  usePageTitle({ bn: "যোগাযোগ", en: "Contact" });
  const { t, n } = useT();

  const cards = [
    {
      Icon: WhatsAppIcon,
      tone: "bg-whatsapp",
      title: t({ bn: "হোয়াটসঅ্যাপ", en: "WhatsApp" }),
      value: n(prettyPhone(SITE.phone)),
      href: whatsappLink(),
      action: t({ bn: "মেসেজ করুন", en: "Send a message" }),
      external: true,
    },
    {
      Icon: Phone,
      tone: "bg-grad-brand",
      title: t({ bn: "কল করুন", en: "Call us" }),
      value: n(prettyPhone(SITE.phone)),
      href: `tel:${SITE.phone}`,
      action: t({ bn: "এখনই কল করুন", en: "Call now" }),
    },
    {
      Icon: Phone,
      tone: "bg-grad-brand",
      title: t({ bn: "বিকল্প নম্বর", en: "Second number" }),
      value: n(prettyPhone(SITE.phoneAlt)),
      href: `tel:${SITE.phoneAlt}`,
      action: t({ bn: "এখনই কল করুন", en: "Call now" }),
    },
    {
      Icon: FacebookIcon,
      tone: "bg-[#1877f2]",
      title: t({ bn: "ফেসবুক পেজ", en: "Facebook page" }),
      value: "Khamar Kunjo",
      href: SITE.facebook,
      action: t({ bn: "পেজ দেখুন", en: "Visit page" }),
      external: true,
    },
  ];

  return (
    <>
      <HeroBand>
        <div className="eyebrow-dark mx-auto">{t({ bn: "আমরা আছি আপনার পাশে", en: "WE'RE HERE TO HELP" })}</div>
        <h1 className="m-0 font-display text-[clamp(32px,4.8vw,56px)] leading-tight font-bold">
          <span className="text-grad-hero">{t({ bn: "যোগাযোগ", en: "Contact" })}</span> {t({ bn: "করুন", en: "us" })}
        </h1>
        <p className="m-0 flex items-center justify-center gap-2 text-lg text-[#d3e3d8]">
          <Clock size={18} className="text-gold-light" />
          {t({ bn: "প্রতিদিন সকাল ৯টা – রাত ১০টা", en: "Every day, 9 am – 10 pm" })}
        </p>
      </HeroBand>

      <section className="container-site py-14 sm:py-18">
        <ul className="m-0 grid list-none grid-cols-1 gap-4.5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, tone, title, value, href, action, external }) => (
            <li key={title}>
              <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="card card-hover flex h-full flex-col gap-3 p-6">
                <span className={`flex size-12 items-center justify-center rounded-[14px] text-white ${tone}`}>
                  <Icon size={22} />
                </span>
                <span className="text-[14px] font-semibold text-soft">{title}</span>
                <span className="text-xl font-bold">{value}</span>
                <span className="mt-auto text-[14.5px] font-bold text-brand">{action} →</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="pb-20">
        <div className="container-site max-w-215">
          <SectionHeading eyebrow={t({ bn: "প্রশ্ন ও উত্তর", en: "FAQ" })} title={t({ bn: "সাধারণ", en: "Common" })} highlight={t({ bn: "প্রশ্ন", en: "questions" })} className="mb-9" />
          <div className="flex flex-col gap-3">
            {FAQS.map((f, i) => (
              <FaqItem key={f.q.en} q={t(f.q)} a={t(f.a)} defaultOpen={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
