import { WhatsAppIcon } from "./BrandIcons";
import { whatsappLink } from "@/constants/site";
import { useT } from "@/lib/i18n";

/** Bottom-right WhatsApp bubble — the shop's main order channel. */
const FloatingWhatsApp = () => {
  const { t } = useT();
  const label = t({ bn: "হোয়াটসঅ্যাপে কথা বলুন", en: "Chat on WhatsApp" });
  return (
    <a
      href={whatsappLink(t({ bn: "আসসালামু আলাইকুম, আমি খামার কুঞ্জ থেকে অর্ডার করতে চাই।", en: "Hello, I'd like to order from Khamar Kunjo." }))}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="fixed right-4 bottom-4 z-40 hidden md:flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_28px_rgba(31,158,85,.45)] transition-transform hover:-translate-y-1 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
};

export default FloatingWhatsApp;
