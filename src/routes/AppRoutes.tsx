import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import PublicLayout from "@/layouts/PublicLayout";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

/* Home ships in the main bundle; other pages are split into their own chunks. */
const Shop = lazy(() => import("@/pages/shop/Shop"));
const ProductDetail = lazy(() => import("@/pages/shop/ProductDetail"));
const Wishlist = lazy(() => import("@/pages/shop/Wishlist"));
const Checkout = lazy(() => import("@/pages/shop/Checkout"));
const GurStory = lazy(() => import("@/pages/marketing/GurStory"));
const About = lazy(() => import("@/pages/marketing/About"));
const Wholesale = lazy(() => import("@/pages/marketing/Wholesale"));
const Contact = lazy(() => import("@/pages/marketing/Contact"));

const PageLoader = () => (
  <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
    <span className="size-9 animate-spin rounded-full border-3 border-chip border-t-leaf" />
  </div>
);

const AppRoutes = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="gur" element={<GurStory />} />
        <Route path="about" element={<About />} />
        <Route path="wholesale" element={<Wholesale />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </Suspense>
);

export default AppRoutes;
