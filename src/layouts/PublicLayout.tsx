import { Outlet } from "react-router-dom";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import Footer from "@/components/common/Footer";
import MobileTabBar from "@/components/common/MobileTabBar";
import Navbar from "@/components/common/Navbar";
import CartDrawer from "@/components/shop/CartDrawer";
import { useT } from "@/lib/i18n";

/** Top bar + navbar + page + footer, with the cart drawer and WhatsApp bubble on every page. */
const PublicLayout = () => {
  const { t } = useT();
  return (
    <div className="flex min-h-screen flex-col bg-page pb-[calc(64px+env(safe-area-inset-bottom))] text-ink md:pb-0">
      <a href="#main" className="skip-link">
        {t({ bn: "মূল অংশে যান", en: "Skip to content" })}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
      <MobileTabBar />
    </div>
  );
};

export default PublicLayout;
