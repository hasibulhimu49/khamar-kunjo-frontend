import type { L } from "@/lib/i18n";

export interface NavItem {
  to: string;
  label: L;
  end?: boolean;
}

export const NAV_LINKS: NavItem[] = [
  { to: "/", label: { bn: "হোম", en: "Home" }, end: true },
  { to: "/shop", label: { bn: "সব পণ্য", en: "Shop" } },
  { to: "/gur", label: { bn: "খেজুরের গুড়", en: "Date gur" } },
  { to: "/about", label: { bn: "আমাদের গল্প", en: "Our story" } },
  { to: "/wholesale", label: { bn: "পাইকারি", en: "Wholesale" } },
  { to: "/contact", label: { bn: "যোগাযোগ", en: "Contact" } },
];
