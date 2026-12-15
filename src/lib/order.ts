import type { CartItem } from "@/stores/cartStore";

export interface OrderDetails {
  name: string;
  phone: string;
  address: string;
  area: "inside" | "outside";
  note?: string;
}

/** Order summary sent to the shop's WhatsApp (always in Bangla — the shop reads it). */
export const buildOrderMessage = (items: CartItem[], d: OrderDetails, delivery: number) => {
  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  const lines = items.map((i, idx) => `${idx + 1}. ${i.product.name.bn} (${i.variantData.label.bn}) × ${i.qty} = ৳${i.lineTotal}`);
  return [
    "🛒 *নতুন অর্ডার — খামার কুঞ্জ*",
    "",
    ...lines,
    "",
    `সাবটোটাল: ৳${subtotal}`,
    `ডেলিভারি (${d.area === "inside" ? "ঢাকার ভেতরে" : "ঢাকার বাইরে"}): ৳${delivery}`,
    `*মোট: ৳${subtotal + delivery}*`,
    "",
    `👤 নাম: ${d.name}`,
    `📞 ফোন: ${d.phone}`,
    `📍 ঠিকানা: ${d.address}`,
    d.note ? `📝 নোট: ${d.note}` : "",
    "",
    "পেমেন্ট: ক্যাশ অন ডেলিভারি",
  ]
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .join("\n");
};
