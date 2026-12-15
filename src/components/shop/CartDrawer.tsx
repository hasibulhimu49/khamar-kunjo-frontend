import { useRef } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Trash2, X } from "lucide-react";
import QtyStepper from "./QtyStepper";
import useFocusTrap from "@/hooks/useFocusTrap";
import { useT } from "@/lib/i18n";
import { useCartItems, useCartStore } from "@/stores/cartStore";

/** Slide-over cart. Opened from the navbar cart button or after adding from a product page. */
const CartDrawer = () => {
  const open = useCartStore((s) => s.drawerOpen);
  const close = useCartStore((s) => s.closeDrawer);
  const setQty = useCartStore((s) => s.setQty);
  const remove = useCartStore((s) => s.remove);
  const { items, subtotal, count } = useCartItems();
  const { t, taka, n } = useT();
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, open, close);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-70">
      <div className="absolute inset-0 bg-[rgba(4,20,12,.55)] backdrop-blur-[2px]" onClick={close} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute top-0 right-0 flex h-full w-full max-w-110 animate-[kk-slide-in_.28s_ease-out] flex-col bg-page shadow-pop"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="cart-title" className="m-0 flex items-center gap-2 text-xl font-bold">
            <ShoppingBag size={21} className="text-brand" />
            {t({ bn: "আপনার কার্ট", en: "Your cart" })}
            {count > 0 && <span className="text-base font-semibold text-soft">({n(count)})</span>}
          </h2>
          <button type="button" className="icon-btn" onClick={close} aria-label={t({ bn: "কার্ট বন্ধ করুন", en: "Close cart" })} data-autofocus>
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex size-18 items-center justify-center rounded-full bg-chip text-brand">
              <ShoppingBag size={32} />
            </span>
            <div>
              <p className="m-0 text-lg font-bold">{t({ bn: "কার্ট এখনো খালি", en: "Your cart is empty" })}</p>
              <p className="mt-1 mb-0 text-muted">{t({ bn: "খামারের তাজা পণ্য বেছে নিন।", en: "Pick something fresh from the farm." })}</p>
            </div>
            <Link to="/shop" onClick={close} className="btn btn-primary px-6 py-3">
              {t({ bn: "পণ্য দেখুন", en: "Browse products" })}
            </Link>
          </div>
        ) : (
          <>
            <ul className="m-0 flex flex-1 list-none flex-col gap-3 overflow-y-auto p-4">
              {items.map((i) => (
                <li key={`${i.productId}-${i.variant}`} className="card flex gap-3.5 p-3 shadow-none">
                  <img src={i.product.image} alt="" className="size-20 flex-none rounded-2xl object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/products/${i.productId}`} onClick={close} className="leading-snug font-bold hover:text-brand">
                        {t(i.product.name)}
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(i.productId, i.variant)}
                        className="flex-none rounded-lg p-1 text-soft hover:text-danger"
                        aria-label={`${t({ bn: "সরিয়ে দিন", en: "Remove" })}: ${t(i.product.name)}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                    <span className="text-[13.5px] text-soft">
                      {t(i.variantData.label)} × {taka(i.variantData.price)}
                    </span>
                    <div className="mt-1 flex items-center justify-between">
                      <QtyStepper size="sm" value={i.qty} onChange={(q) => setQty(i.productId, i.variant, q)} />
                      <span className="font-bold">{taka(i.lineTotal)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line bg-surface px-5 pt-4 pb-5">
              <div className="flex items-center justify-between text-lg">
                <span className="font-semibold text-muted">{t({ bn: "সাবটোটাল", en: "Subtotal" })}</span>
                <span className="font-bold">{taka(subtotal)}</span>
              </div>
              <p className="mt-1 mb-4 text-[13px] text-soft">{t({ bn: "ডেলিভারি চার্জ চেকআউটে যোগ হবে।", en: "Delivery charge is added at checkout." })}</p>
              <Link to="/checkout" onClick={close} className="btn btn-primary w-full py-3.5 text-base">
                {t({ bn: "চেকআউট করুন", en: "Go to checkout" })}
              </Link>
              <button type="button" onClick={close} className="mt-2 w-full py-2 text-sm font-semibold text-muted hover:text-brand">
                {t({ bn: "আরও কেনাকাটা করুন", en: "Keep shopping" })}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
