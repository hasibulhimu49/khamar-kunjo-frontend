import type { L } from "@/lib/i18n";

/** Business details — edit here and the whole site follows. */
export const SITE = {
  name: { bn: "খামার কুঞ্জ", en: "Khamar Kunjo" } satisfies L,
  tagline: { bn: "প্রকৃতির কাছাকাছি, সুস্থ আগামী'র জন্য", en: "Close to nature, for a healthier tomorrow" } satisfies L,
  bio: {
    bn: "খেজুর, মধু, ঘি, গুড় ও প্রাকৃতিক পণ্য। খামার থেকে আপনার ঘরে।",
    en: "Dates, honey, ghee, gur and natural products — from our farm to your home.",
  } satisfies L,
  /** Main number: calls + WhatsApp (Facebook page & gur banner). */
  phone: "01738384845",
  /** Second number shown on the gur video. */
  phoneAlt: "01718214203",
  /** wa.me format: country code + number without the leading 0. */
  whatsapp: "8801738384845",
  facebook: "https://www.facebook.com/people/Khamar-Kunjo/61595509030304/",
  /** Delivery charge in Taka. TODO: confirm with the business. */
  delivery: { insideDhaka: 70, outsideDhaka: 130 },
} as const;

/** "01738384845" → "01738-384845" */
export const prettyPhone = (p: string) => `${p.slice(0, 5)}-${p.slice(5)}`;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** The five promises printed on the product banner. */
export const PROMISES: { icon: "sprout" | "home" | "fish" | "handshake" | "truck"; label: L }[] = [
  { icon: "sprout", label: { bn: "প্রাকৃতিক খাদ্য", en: "Natural food" } },
  { icon: "home", label: { bn: "নিজস্ব খামার", en: "Our own farm" } },
  { icon: "fish", label: { bn: "দেশীয় উৎপাদন", en: "Locally produced" } },
  { icon: "handshake", label: { bn: "কৃষক ও গ্রামীণ উৎপাদকদের পাশে", en: "Standing with rural farmers" } },
  { icon: "truck", label: { bn: "ঘরে পৌঁছে দিচ্ছি সেরা পণ্য", en: "The best, delivered home" } },
];

export const FAQS: { q: L; a: L }[] = [
  {
    q: { bn: "কীভাবে অর্ডার করব?", en: "How do I order?" },
    a: {
      bn: "পণ্য কার্টে যোগ করে চেকআউটে নাম, ফোন ও ঠিকানা দিন। “হোয়াটসঅ্যাপে অর্ডার পাঠান” চাপলেই পুরো অর্ডার আমাদের কাছে চলে আসবে। চাইলে সরাসরি কল করেও অর্ডার করতে পারেন।",
      en: "Add products to the cart, enter your name, phone and address at checkout and tap “Send order on WhatsApp” — the full order reaches us instantly. You can also simply call us.",
    },
  },
  {
    q: { bn: "সারাদেশে ডেলিভারি দেন?", en: "Do you deliver nationwide?" },
    a: {
      bn: "হ্যাঁ, সারা বাংলাদেশে হোম ডেলিভারি দেওয়া হয়। ঢাকার ভেতরে সাধারণত ১–২ দিন, ঢাকার বাইরে ২–৪ দিন সময় লাগে।",
      en: "Yes, we deliver to homes all over Bangladesh — usually 1–2 days inside Dhaka and 2–4 days outside.",
    },
  },
  {
    q: { bn: "পেমেন্ট কীভাবে করব?", en: "How do I pay?" },
    a: {
      bn: "ক্যাশ অন ডেলিভারি — পণ্য হাতে পেয়ে টাকা দিন। চাইলে বিকাশ/নগদেও অগ্রিম পেমেন্ট করতে পারেন।",
      en: "Cash on delivery — pay when the parcel arrives. Advance payment via bKash/Nagad is also possible.",
    },
  },
  {
    q: { bn: "গুড় খাঁটি কিনা কীভাবে বুঝব?", en: "How do I know the gur is pure?" },
    a: {
      bn: "আমাদের গুড় নিজেদের তত্ত্বাবধানে রস সংগ্রহ করে তৈরি — কোনো চিনি, হাইড্রোজ বা রং মেশানো হয় না। খাঁটি গুড়ের রং গাঢ় বাদামি, ঘ্রাণ মিষ্টি এবং মুখে দিলে সহজে গলে যায়।",
      en: "Our gur is made from sap we collect ourselves — no sugar, hydros or colour added. Pure gur is deep brown, smells sweet and melts easily in the mouth.",
    },
  },
  {
    q: { bn: "পাইকারি কিনতে চাই, কী করব?", en: "I want to buy wholesale — what now?" },
    a: {
      bn: "দোকান, রেস্তোরাঁ বা রিসেলারদের জন্য পাইকারি দামের ব্যবস্থা আছে। পাইকারি পাতায় ফর্ম পূরণ করুন অথবা সরাসরি কল দিন।",
      en: "We offer wholesale pricing for shops, restaurants and resellers. Fill in the wholesale form or call us directly.",
    },
  },
  {
    q: { bn: "পণ্য পছন্দ না হলে?", en: "What if I'm not happy with the product?" },
    a: {
      bn: "ডেলিভারির সময় পণ্য দেখে নিন। কোনো সমস্যা থাকলে ২৪ ঘণ্টার মধ্যে জানালে আমরা পরিবর্তন বা টাকা ফেরতের ব্যবস্থা করব।",
      en: "Check the product at delivery. Tell us about any problem within 24 hours and we will replace it or refund you.",
    },
  },
];
