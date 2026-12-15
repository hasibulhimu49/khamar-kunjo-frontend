import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BadgeCheck, CircleCheck, Package, Repeat, Store, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/BrandIcons";
import Field from "@/components/common/Field";
import HeroBand from "@/components/common/HeroBand";
import { CATEGORIES } from "@/constants/products";
import { whatsappLink } from "@/constants/site";
import usePageTitle from "@/hooks/usePageTitle";
import useRevalidateOnLang from "@/hooks/useRevalidateOnLang";
import { useT, type L } from "@/lib/i18n";
import { BD_PHONE, cn, toLatinDigits } from "@/lib/utils";

const PERKS = [
  { Icon: BadgeCheck, title: { bn: "বিশেষ পাইকারি দাম", en: "Special trade prices" }, text: { bn: "পরিমাণ যত বেশি, দাম তত কম।", en: "The more you buy, the lower the price." } },
  { Icon: Repeat, title: { bn: "নিয়মিত সরবরাহ", en: "Regular supply" }, text: { bn: "সাপ্তাহিক বা মাসিক চাহিদামতো।", en: "Weekly or monthly, as you need." } },
  { Icon: Package, title: { bn: "কাস্টম প্যাকেজিং", en: "Custom packing" }, text: { bn: "আপনার ব্র্যান্ডে প্যাকিং সম্ভব।", en: "Packing under your brand is possible." } },
  { Icon: Truck, title: { bn: "সারাদেশে পৌঁছে দেওয়া", en: "Delivered anywhere" }, text: { bn: "কুরিয়ার বা ট্রান্সপোর্টে।", en: "By courier or freight." } },
];

const makeSchema = (t: (l: L) => string) =>
  z.object({
    name: z.string().trim().min(2, t({ bn: "আপনার নাম লিখুন", en: "Enter your name" })),
    business: z.string().trim().min(2, t({ bn: "দোকান/প্রতিষ্ঠানের নাম লিখুন", en: "Enter your business name" })),
    phone: z
      .string()
      .transform((s) => toLatinDigits(s).replace(/[\s-]/g, ""))
      .pipe(z.string().regex(BD_PHONE, t({ bn: "সঠিক মোবাইল নম্বর দিন", en: "Enter a valid mobile number" }))),
    products: z.array(z.string()).min(1, t({ bn: "অন্তত একটি পণ্য বেছে নিন", en: "Pick at least one product" })),
    quantity: z.string().trim().min(1, t({ bn: "আনুমানিক পরিমাণ লিখুন", en: "Enter an approximate quantity" })),
    location: z.string().trim().optional(),
  });

type FormIn = z.input<ReturnType<typeof makeSchema>>;
type FormOut = z.output<ReturnType<typeof makeSchema>>;

const Wholesale = () => {
  usePageTitle({ bn: "পাইকারি", en: "Wholesale" });
  const { t, lang } = useT();
  const schema = useMemo(() => makeSchema(t), [t]);
  const [sentLink, setSentLink] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<FormIn, unknown, FormOut>({ resolver: zodResolver(schema), mode: "onTouched", defaultValues: { products: [], name: "", business: "", phone: "", quantity: "", location: "" } });
  const picked = watch("products");
  useRevalidateOnLang(lang, errors, trigger);

  const onSubmit = (d: FormOut) => {
    const names = d.products.map((id) => CATEGORIES.find((c) => c.id === id)?.label.bn ?? id).join(", ");
    const msg = [
      "🏪 *পাইকারি অনুসন্ধান — খামার কুঞ্জ*",
      `নাম: ${d.name}`,
      `প্রতিষ্ঠান: ${d.business}`,
      `ফোন: ${d.phone}`,
      `পণ্য: ${names}`,
      `পরিমাণ: ${d.quantity}`,
      d.location ? `এলাকা: ${d.location}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const link = whatsappLink(msg);
    window.open(link, "_blank", "noopener");
    setSentLink(link);
  };

  const err = (k: keyof FormIn) => ({ "aria-invalid": !!errors[k], "aria-describedby": `${k}-msg` });

  return (
    <>
      <HeroBand image="/img/banner-gur.jpg">
        <div className="eyebrow-dark mx-auto">
          <Store size={15} className="text-gold-light" />
          {t({ bn: "ব্যবসায়ীদের জন্য", en: "FOR BUSINESSES" })}
        </div>
        <h1 className="m-0 font-display text-[clamp(32px,4.8vw,56px)] leading-tight font-bold">
          {t({ bn: "পাইকারি", en: "Wholesale" })} <span className="text-grad-hero">{t({ bn: "অর্ডার", en: "orders" })}</span>
        </h1>
        <p className="m-0 text-lg text-[#d3e3d8]">{t({ bn: "দোকান, রেস্তোরাঁ, মিষ্টির দোকান ও রিসেলারদের জন্য খাঁটি পণ্য — নিয়মিত সরবরাহে।", en: "Pure products for shops, restaurants, sweet makers and resellers — with regular supply." })}</p>
      </HeroBand>

      <section className="container-site grid items-start gap-10 py-14 sm:py-18 lg:grid-cols-[.9fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <h2 className="m-0 font-display text-[clamp(24px,3vw,34px)] font-bold">{t({ bn: "কেন খামার কুঞ্জ থেকে পাইকারি?", en: "Why buy wholesale from us?" })}</h2>
          {PERKS.map(({ Icon, title, text }) => (
            <div key={title.en} className="card flex items-center gap-4 p-5 shadow-none">
              <span className="bg-grad-brand flex size-12 flex-none items-center justify-center rounded-[14px] text-gold-light">
                <Icon size={22} />
              </span>
              <div>
                <div className="text-[16.5px] font-bold">{t(title)}</div>
                <div className="text-[14.5px] text-muted">{t(text)}</div>
              </div>
            </div>
          ))}
        </div>

        {sentLink ? (
          <div className="card flex flex-col items-center gap-4 px-7 py-12 text-center shadow-pop">
            <span className="flex size-18 items-center justify-center rounded-full bg-chip text-brand">
              <CircleCheck size={38} />
            </span>
            <h2 className="m-0 font-display text-2xl font-bold">{t({ bn: "ধন্যবাদ!", en: "Thank you!" })}</h2>
            <p className="m-0 text-muted">{t({ bn: "হোয়াটসঅ্যাপে বার্তাটি পাঠিয়ে দিন — আমরা দ্রুত পাইকারি দামের তালিকা জানাব।", en: "Send the message in WhatsApp — we'll reply quickly with our trade price list." })}</p>
            <a href={sentLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp px-6 py-3">
              <WhatsAppIcon size={18} />
              {t({ bn: "হোয়াটসঅ্যাপ আবার খুলুন", en: "Open WhatsApp again" })}
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="card flex flex-col gap-5 p-6 shadow-pop sm:p-8">
            <h2 className="m-0 text-xl font-bold">{t({ bn: "পাইকারি দাম জানতে ফর্মটি পূরণ করুন", en: "Tell us what you need" })}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label={t({ bn: "আপনার নাম", en: "Your name" })} error={errors.name?.message}>
                <input id="name" autoComplete="name" className="field" {...err("name")} {...register("name")} />
              </Field>
              <Field id="business" label={t({ bn: "দোকান/প্রতিষ্ঠান", en: "Business name" })} error={errors.business?.message}>
                <input id="business" autoComplete="organization" className="field" {...err("business")} {...register("business")} />
              </Field>
              <Field id="phone" label={t({ bn: "মোবাইল নম্বর", en: "Mobile number" })} error={errors.phone?.message}>
                <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className="field" {...err("phone")} {...register("phone")} />
              </Field>
              <Field id="location" label={t({ bn: "এলাকা/জেলা (ঐচ্ছিক)", en: "Area / district (optional)" })}>
                <input id="location" className="field" {...register("location")} />
              </Field>
            </div>
            <fieldset className="m-0 border-0 p-0" aria-describedby="products-msg">
              <legend className="field-label">{t({ bn: "কোন পণ্য প্রয়োজন?", en: "Which products?" })}</legend>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => {
                  const on = picked.includes(c.id);
                  return (
                    <label key={c.id} className={cn("option-chip flex cursor-pointer items-center gap-2", on && "border-leaf bg-chip text-brand")}>
                      <input type="checkbox" value={c.id} className="size-4 accent-leaf dark:accent-leaf-light" {...register("products")} />
                      {t(c.label)}
                    </label>
                  );
                })}
              </div>
              {errors.products && (
                <p id="products-msg" role="alert" className="mt-1.5 mb-0 text-[13.5px] font-semibold text-danger">
                  {errors.products.message}
                </p>
              )}
            </fieldset>
            <Field id="quantity" label={t({ bn: "আনুমানিক পরিমাণ", en: "Approximate quantity" })} error={errors.quantity?.message} hint={t({ bn: "যেমন: মাসে ৫০ কেজি গুড়", en: "e.g. 50 kg of gur a month" })}>
              <input id="quantity" className="field" {...err("quantity")} {...register("quantity")} />
            </Field>
            <button type="submit" className="btn btn-whatsapp w-full py-4 text-base">
              <WhatsAppIcon size={20} />
              {t({ bn: "হোয়াটসঅ্যাপে পাঠান", en: "Send on WhatsApp" })}
            </button>
          </form>
        )}
      </section>
    </>
  );
};

export default Wholesale;
