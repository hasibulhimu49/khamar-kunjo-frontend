import type { L } from "@/lib/i18n";

export type CategoryId = "gur" | "dates" | "honey" | "ghee" | "nuts" | "fish" | "seasonal";

export interface Variant {
  label: L;
  price: number; // Taka
  oldPrice?: number;
}

export interface Product {
  id: string; // also the URL slug: /products/:id
  category: CategoryId;
  name: L;
  short: L;
  description: L;
  highlights: L[];
  image: string;
  /** extra photos shown as thumbnails on the product page */
  gallery?: string[];
  variants: Variant[];
  badge?: L;
  featured?: boolean;
  seasonal?: boolean;
}

export const CATEGORIES: { id: CategoryId; label: L }[] = [
  { id: "gur", label: { bn: "খেজুরের গুড়", en: "Date palm gur" } },
  { id: "dates", label: { bn: "খেজুর", en: "Dates" } },
  { id: "honey", label: { bn: "মধু", en: "Honey" } },
  { id: "ghee", label: { bn: "ঘি", en: "Ghee" } },
  { id: "nuts", label: { bn: "বাদাম", en: "Nuts" } },
  { id: "fish", label: { bn: "মাছ ও শুটকি", en: "Fish" } },
  { id: "seasonal", label: { bn: "মৌসুমি ফল", en: "Seasonal fruit" } },
];

export const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!.label;

const w = (bn: string, en: string): L => ({ bn, en });
const NO_CHEMICALS: L = { bn: "কোনো কেমিক্যাল বা ভেজাল নেই", en: "No chemicals or adulteration" };

/*
 * Photo sources (public/img/products):
 * - patali-gur-real.jpg — frame from Khamar Kunjo's own Facebook video
 * - jhola-gur.jpg — Wikimedia Commons "Nolen gur … Kakdwip", by Billjones94, CC0
 * - dates (5t6D43cwOcY), honey (JwTJ4t4aKPc), ghee (xhOUnxVVb6s), nuts (AYTMVeGXG8w),
 *   fish (wOtKtwUcIHI), shutki (ZOuc2x82DC0), papaya (Ooj1c6fhdFM) — Unsplash, Unsplash License
 * Replace with the shop's own product photos when available.
 */

// NOTE: prices are sample values for the prototype — replace them with the shop's real prices.
export const PRODUCTS: Product[] = [
  {
    id: "patali-gur",
    category: "gur",
    name: { bn: "খাঁটি খেজুরের পাটালি গুড়", en: "Pure date palm patali gur" },
    short: { bn: "নিজেদের গাছের রস, নিজেদের হাতে জ্বাল", en: "Sap from our own trees, cooked by hand" },
    description: {
      bn: "শীতের ভোরে নিজেদের তত্ত্বাবধানে খেজুর গাছ থেকে রস সংগ্রহ করে মাটির চুলায় জ্বাল দিয়ে তৈরি পাটালি। কোনো চিনি, রং বা কেমিক্যাল মেশানো হয় না — ঘ্রাণেই বুঝবেন আসল গুড়।",
      en: "Sap collected at dawn from date palms under our own supervision, slow-cooked over a clay oven and set into patali. No sugar, colour or chemicals — you'll know it by the aroma.",
    },
    highlights: [
      { bn: "নিজেদের তত্ত্বাবধানে রস সংগ্রহ ও প্রস্তুত", en: "Sap collected & cooked under our supervision" },
      { bn: "চিনি ও হাইড্রোজমুক্ত", en: "No sugar, no hydros" },
      { bn: "ফুড-গ্রেড প্যাকেটে সিল করা", en: "Sealed in food-grade packs" },
    ],
    image: "/img/products/patali-gur-real.jpg",
    gallery: ["/img/gur.jpg"],
    variants: [
      { label: w("৫০০ গ্রাম", "500 g"), price: 300 },
      { label: w("১ কেজি", "1 kg"), price: 580, oldPrice: 650 },
      { label: w("২ কেজি", "2 kg"), price: 1120, oldPrice: 1300 },
    ],
    badge: { bn: "মৌসুমের সেরা", en: "Season's best" },
    featured: true,
    seasonal: true,
  },
  {
    id: "jhola-gur",
    category: "gur",
    name: { bn: "ঝোলা গুড় (দানাদার)", en: "Liquid date gur (jhola)" },
    short: { bn: "পিঠা-পায়েসের জন্য নরম দানাদার গুড়", en: "Soft, grainy gur for pitha & payesh" },
    description: {
      bn: "পাটালি হওয়ার আগের নরম, দানাদার ঝোলা গুড়। শীতের পিঠা, পায়েস আর মুড়ির সাথে অসাধারণ। বায়ুরোধী জারে প্যাক করে পাঠানো হয়।",
      en: "The soft, grainy gur before it sets into patali. Perfect with winter pitha, payesh or puffed rice. Shipped in airtight jars.",
    },
    highlights: [
      { bn: "পিঠা, পায়েস ও মুড়ির সাথে", en: "For pitha, payesh and muri" },
      NO_CHEMICALS,
      { bn: "বায়ুরোধী জারে প্যাক", en: "Packed in airtight jars" },
    ],
    image: "/img/products/jhola-gur.jpg",
    gallery: ["/img/gurjar.jpg"],
    variants: [
      { label: w("৫০০ গ্রাম", "500 g"), price: 280 },
      { label: w("১ কেজি", "1 kg"), price: 540 },
    ],
    featured: true,
    seasonal: true,
  },
  {
    id: "premium-dates",
    category: "dates",
    name: { bn: "প্রিমিয়াম খেজুর", en: "Premium dates" },
    short: { bn: "নরম, রসালো ও প্রাকৃতিকভাবে মিষ্টি", en: "Soft, juicy and naturally sweet" },
    description: {
      bn: "বাছাই করা নরম ও রসালো খেজুর। সকালের নাস্তা, ইফতার কিংবা প্রিয়জনকে উপহার দেওয়ার জন্য আদর্শ।",
      en: "Hand-sorted soft and juicy dates. Ideal for breakfast, iftar or a gift for loved ones.",
    },
    highlights: [
      { bn: "হাতে বাছাই করা", en: "Hand-sorted" },
      { bn: "ইফতার ও উপহারের জন্য", en: "For iftar and gifting" },
      NO_CHEMICALS,
    ],
    image: "/img/products/dates.jpg",
    variants: [
      { label: w("৫০০ গ্রাম", "500 g"), price: 550 },
      { label: w("১ কেজি", "1 kg"), price: 1050 },
    ],
    featured: true,
  },
  {
    id: "natural-honey",
    category: "honey",
    name: { bn: "খাঁটি প্রাকৃতিক মধু", en: "Pure natural honey" },
    short: { bn: "চাক থেকে সরাসরি, অপরিশোধিত", en: "Straight from the comb, unprocessed" },
    description: {
      bn: "মৌচাক থেকে সংগ্রহ করা খাঁটি মধু — কোনো ভেজাল বা চিনি মেশানো নয়। প্রতিদিনের সুস্থতার সঙ্গী।",
      en: "Pure honey harvested from the comb — no adulteration, no added sugar. A daily companion for good health.",
    },
    highlights: [
      { bn: "চাক থেকে সরাসরি সংগ্রহ", en: "Harvested straight from the comb" },
      { bn: "চিনি মেশানো নয়", en: "No added sugar" },
      { bn: "কাচের জারে প্যাক", en: "Packed in glass jars" },
    ],
    image: "/img/products/honey.jpg",
    variants: [
      { label: w("৫০০ গ্রাম", "500 g"), price: 450 },
      { label: w("১ কেজি", "1 kg"), price: 850 },
    ],
    badge: { bn: "জনপ্রিয়", en: "Popular" },
    featured: true,
  },
  {
    id: "gawa-ghee",
    category: "ghee",
    name: { bn: "গাওয়া ঘি", en: "Pure cow ghee" },
    short: { bn: "দেশি গরুর দুধের সর থেকে তৈরি", en: "Made from local cow's milk cream" },
    description: {
      bn: "দেশি গরুর দুধের সর জ্বাল দিয়ে ঐতিহ্যবাহী পদ্ধতিতে তৈরি দানাদার গাওয়া ঘি। সুগন্ধে ভরপুর।",
      en: "Granular ghee slow-cooked the traditional way from local cow's milk cream. Rich in aroma.",
    },
    highlights: [
      { bn: "দেশি গরুর দুধের সর", en: "Local cow's milk cream" },
      { bn: "ঐতিহ্যবাহী পদ্ধতিতে জ্বাল", en: "Slow-cooked the traditional way" },
      { bn: "দানাদার ও সুগন্ধি", en: "Granular and aromatic" },
    ],
    image: "/img/products/ghee.jpg",
    variants: [
      { label: w("২৫০ গ্রাম", "250 g"), price: 400 },
      { label: w("৫০০ গ্রাম", "500 g"), price: 780 },
      { label: w("১ কেজি", "1 kg"), price: 1500 },
    ],
    featured: true,
  },
  {
    id: "mixed-nuts",
    category: "nuts",
    name: { bn: "মিক্সড বাদাম", en: "Mixed nuts" },
    short: { bn: "কাজু, কাঠবাদাম ও আখরোটের মিশ্রণ", en: "Cashew, almond & walnut mix" },
    description: {
      bn: "কাজুবাদাম, কাঠবাদাম ও আখরোটের পুষ্টিকর মিশ্রণ। নাস্তা ও শক্তির জন্য সেরা।",
      en: "A nourishing mix of cashews, almonds and walnuts. Great for snacking and energy.",
    },
    highlights: [
      { bn: "তিন রকম বাদাম", en: "Three kinds of nuts" },
      { bn: "বায়ুরোধী প্যাকেট", en: "Airtight pack" },
      NO_CHEMICALS,
    ],
    image: "/img/products/nuts.jpg",
    variants: [
      { label: w("২৫০ গ্রাম", "250 g"), price: 420 },
      { label: w("৫০০ গ্রাম", "500 g"), price: 820 },
    ],
  },
  {
    id: "deshi-fish",
    category: "fish",
    name: { bn: "দেশি তাজা মাছ", en: "Fresh local fish" },
    short: { bn: "পুকুর ও নদীর ফরমালিনমুক্ত মাছ", en: "Formalin-free pond & river fish" },
    description: {
      bn: "গ্রামের পুকুর ও নদী থেকে সংগ্রহ করা ফরমালিনমুক্ত তাজা দেশি মাছ। প্রাপ্যতা সাপেক্ষে।",
      en: "Formalin-free fresh local fish from village ponds and rivers. Subject to availability.",
    },
    highlights: [
      { bn: "ফরমালিনমুক্ত", en: "Formalin-free" },
      { bn: "প্রাপ্যতা সাপেক্ষে", en: "Subject to availability" },
      { bn: "বরফ দিয়ে প্যাক", en: "Packed on ice" },
    ],
    image: "/img/products/fish.jpg",
    variants: [{ label: w("১ কেজি", "1 kg"), price: 650 }],
  },
  {
    id: "deshi-shutki",
    category: "fish",
    name: { bn: "দেশি শুটকি", en: "Sun-dried fish (shutki)" },
    short: { bn: "প্রাকৃতিক রোদে শুকানো", en: "Dried naturally in the sun" },
    description: {
      bn: "প্রাকৃতিক রোদে শুকানো পরিষ্কার দেশি শুটকি। কোনো কীটনাশক বা কেমিক্যাল ব্যবহার করা হয় না।",
      en: "Clean local fish dried naturally in the sun. No pesticides or chemicals used.",
    },
    highlights: [
      { bn: "রোদে শুকানো", en: "Sun-dried" },
      { bn: "কীটনাশকমুক্ত", en: "Pesticide-free" },
      { bn: "পরিষ্কার ও বাছাই করা", en: "Cleaned and sorted" },
    ],
    image: "/img/products/shutki.jpg",
    variants: [
      { label: w("২৫০ গ্রাম", "250 g"), price: 350 },
      { label: w("৫০০ গ্রাম", "500 g"), price: 680 },
    ],
  },
  {
    id: "deshi-papaya",
    category: "seasonal",
    name: { bn: "দেশি পেঁপে", en: "Local papaya" },
    short: { bn: "গাছপাকা, কার্বাইডমুক্ত", en: "Tree-ripened, carbide-free" },
    description: {
      bn: "নিজস্ব খামারের গাছপাকা মিষ্টি পেঁপে। কার্বাইড বা কেমিক্যাল দিয়ে পাকানো নয়। মৌসুম অনুযায়ী পাওয়া যায়।",
      en: "Sweet tree-ripened papaya from our own farm, never ripened with carbide. Available in season.",
    },
    highlights: [
      { bn: "নিজস্ব খামারের", en: "From our own farm" },
      { bn: "গাছপাকা", en: "Tree-ripened" },
      { bn: "কার্বাইডমুক্ত", en: "Carbide-free" },
    ],
    image: "/img/products/papaya.jpg",
    variants: [{ label: w("প্রতি কেজি", "per kg"), price: 120 }],
    seasonal: true,
  },
];

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
