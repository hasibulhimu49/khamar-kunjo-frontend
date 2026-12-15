import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { findProduct } from "@/constants/products";

/**
 * Cart — client-side only, persisted as `kk-cart`.
 * A line is a product + chosen weight (variant index). Prices are always read from the catalogue,
 * so a price change in constants/products.ts is reflected in saved carts.
 */
export interface CartLine {
  productId: string;
  variant: number;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  drawerOpen: boolean;
  add: (productId: string, variant: number, qty?: number) => void;
  setQty: (productId: string, variant: number, qty: number) => void;
  remove: (productId: string, variant: number) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const same = (l: CartLine, id: string, v: number) => l.productId === id && l.variant === v;
export const MAX_QTY = 50;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      drawerOpen: false,
      add: (productId, variant, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => same(l, productId, variant));
          if (existing) {
            return {
              lines: s.lines.map((l) => (same(l, productId, variant) ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l)),
            };
          }
          return { lines: [...s.lines, { productId, variant, qty }] };
        }),
      setQty: (productId, variant, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => !same(l, productId, variant))
              : s.lines.map((l) => (same(l, productId, variant) ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
        })),
      remove: (productId, variant) => set((s) => ({ lines: s.lines.filter((l) => !same(l, productId, variant)) })),
      clear: () => set({ lines: [] }),
      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),
    }),
    { name: "kk-cart", storage: createJSONStorage(() => localStorage), partialize: (s) => ({ lines: s.lines }) }
  )
);

/** Cart lines joined with catalogue data; lines whose product/variant no longer exists are skipped. */
export const useCartItems = () => {
  const lines = useCartStore((s) => s.lines);
  const items = lines.flatMap((l) => {
    const product = findProduct(l.productId);
    const variant = product?.variants[l.variant];
    return product && variant ? [{ ...l, product, variantData: variant, lineTotal: variant.price * l.qty }] : [];
  });
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  return { items, subtotal, count };
};

export type CartItem = ReturnType<typeof useCartItems>["items"][number];
