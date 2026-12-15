import { Flame, Package, TreePalm, Truck } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { useT } from "@/lib/i18n";

const STEPS = [
  {
    Icon: TreePalm,
    title: { bn: "ভোরে রস সংগ্রহ", en: "Sap at dawn" },
    text: { bn: "শীতের রাতে গাছে হাঁড়ি বেঁধে ভোরে টাটকা খেজুরের রস নামানো হয়।", en: "Clay pots are tied to the palms overnight and the fresh sap is brought down at dawn." },
  },
  {
    Icon: Flame,
    title: { bn: "মাটির চুলায় জ্বাল", en: "Cooked over clay ovens" },
    text: { bn: "ছেঁকে নিয়ে বড় তাফালে ধীরে জ্বাল — কোনো চিনি বা কেমিক্যাল ছাড়া।", en: "Strained and slow-cooked in wide pans — no sugar, no chemicals." },
  },
  {
    Icon: Package,
    title: { bn: "যত্নে প্যাকিং", en: "Packed with care" },
    text: { bn: "ঠান্ডা হলে পাটালি বা ঝোলা গুড় ফুড-গ্রেড প্যাকেট ও জারে সিল করা হয়।", en: "Once set, patali and jhola gur are sealed in food-grade packs and jars." },
  },
  {
    Icon: Truck,
    title: { bn: "আপনার দরজায়", en: "To your door" },
    text: { bn: "কুরিয়ারে সারাদেশে হোম ডেলিভারি, হাতে পেয়ে টাকা পরিশোধ।", en: "Couriered to your home anywhere in Bangladesh — pay when it arrives." },
  },
];

/** Tree → pan → pack → door. */
const ProcessSteps = () => {
  const { t, n } = useT();
  return (
    <section className="bg-surface2 py-12 sm:py-22">
      <div className="container-site">
        <SectionHeading
          eyebrow={t({ bn: "গাছ থেকে আপনার ঘরে", en: "FROM TREE TO TABLE" })}
          title={t({ bn: "আমাদের গুড়", en: "How our gur" })}
          highlight={t({ bn: "যেভাবে তৈরি হয়", en: "is made" })}
          lead={t({ bn: "প্রতিটি ধাপ আমাদের নিজেদের তত্ত্বাবধানে — তাই মান নিয়ে কোনো আপস নেই।", en: "Every step happens under our own supervision — so there is no compromise on quality." })}
          className="mb-8 sm:mb-11"
        />
        <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 sm:gap-4.5 lg:grid-cols-4">
          {STEPS.map(({ Icon, title, text }, i) => (
            <li key={title.en} className="card relative flex items-start gap-4 p-4.5 sm:block sm:px-6 sm:pt-7 sm:pb-6">
              <span className="absolute top-3 right-4 font-display text-2xl font-bold text-gold/35 sm:top-5 sm:right-5 sm:text-4xl">{n(`0${i + 1}`)}</span>
              <span className="bg-grad-brand flex size-12 flex-none items-center justify-center rounded-[14px] text-gold-light shadow-[0_10px_24px_rgba(11,77,44,.28)] sm:size-13 sm:rounded-[15px]">
                <Icon size={24} />
              </span>
              <div className="pr-6 sm:pr-0">
                <h3 className="mt-0 mb-1 text-[16.5px] font-bold text-ink sm:mt-4 sm:mb-2 sm:text-lg">{t(title)}</h3>
                <p className="m-0 text-[14.5px] leading-relaxed text-muted sm:text-[15px]">{t(text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSteps;
