import { Link } from "react-router-dom";
import usePageTitle from "@/hooks/usePageTitle";
import { useT } from "@/lib/i18n";

const NotFound = () => {
  usePageTitle({ bn: "পাতা পাওয়া যায়নি", en: "Page not found" });
  const { t, n } = useT();
  return (
    <section className="relative overflow-hidden px-4.5 py-24 text-center">
      <div className="orb-backdrop" />
      <div className="relative mx-auto flex max-w-130 flex-col items-center gap-4">
        <div className="text-grad font-display text-[120px] leading-none font-bold">{n(404)}</div>
        <h1 className="m-0 text-2xl font-bold">{t({ bn: "এই পাতাটি খুঁজে পাওয়া যায়নি", en: "We couldn't find that page" })}</h1>
        <p className="m-0 text-muted">{t({ bn: "লিংকটি হয়তো পুরোনো। চলুন হোমে ফিরে যাই।", en: "The link may be out of date. Let's head back home." })}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary px-6 py-3">
            {t({ bn: "হোমে ফিরুন", en: "Go home" })}
          </Link>
          <Link to="/shop" className="btn btn-outline px-6 py-3">
            {t({ bn: "পণ্য দেখুন", en: "Browse products" })}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
