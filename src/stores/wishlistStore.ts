import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { findProduct } from "@/constants/products";

/**
 * Wishlist — product ids, newest first, persisted as `kk-wishlist`.
 * Product data always comes from the catalogue; ids that no longer exist are skipped.
 */
interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) => set((s) => ({ ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [id, ...s.ids] })),
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      clear: () => set({ ids: [] }),
    }),
    { name: "kk-wishlist", storage: createJSONStorage(() => localStorage) }
  )
);

export const useIsWishlisted = (id: string) => useWishlistStore((s) => s.ids.includes(id));

/** Wishlisted products that still exist in the catalogue. */
export const useWishlistProducts = () => {
  const ids = useWishlistStore((s) => s.ids);
  return ids.flatMap((id) => {
    const p = findProduct(id);
    return p ? [p] : [];
  });
};
