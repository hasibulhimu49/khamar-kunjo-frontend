import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Banknote, CircleCheck, Phone, ShoppingBag } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/BrandIcons";
import Field from "@/components/common/Field";
import QtyStepper from "@/components/shop/QtyStepper";
import { SITE, prettyPhone, whatsappLink } from "@/constants/site";
import usePageTitle from "@/hooks/usePageTitle";
import useRevalidateOnLang from "@/hooks/useRevalidateOnLang";
import { useT, type L } from "@/lib/i18n";
import { buildOrderMessage } from "@/lib/order";
import { BD_PHONE, cn, toLatinDigits } from "@/lib/utils";
import { useCartItems, useCartStore } from "@/stores/cartStore";

const makeSchema = (t: (l: L) => string) =>
  z.object({
    name: z.string().trim().min(2, t({ bn: "আপনার নাম লিখুন", en: "Enter your name" })),
    phone: z
      .string()
      .transform((s) => toLatinDigits(s).replace(/[\s-]/g, ""))
      .pipe(z.string().regex(BD_PHONE, t({ bn: "সঠিক মোবাইল নম্বর দিন (যেমন ০১৭XXXXXXXX)", en: "Enter a valid mobile number (e.g. 017XXXXXXXX)" }))),
    address: z.string().trim().min(10, t({ bn: "বাসা, রোড, এলাকা ও জেলাসহ পূর্ণ ঠিকানা দিন", en: "Enter your full address with area and district" })),
    area: z.enum(["inside", "outside"]),
    note: z.string().trim().max(300).optional(),
  });

type FormIn = z.input<ReturnType<typeof makeSchema>>;
type FormOut = z.output<ReturnType<typeof makeSchema>>;

const Checkout = () => {
  usePageTitle({ bn: "চেকআউট", en: "Checkout" });
  const { t, taka, n, lang } = useT();
  const { items, subtotal } = useCartItems();
  const setQty = useCartStore((s) => s.setQty);
  const clear = useCartStore((s) => s.clear);
  const [sent, setSent] = useState<{ total: number; link: string } | null>(null);
  const schema = useMemo(() => makeSchema(t), [t]);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormIn, unknown, FormOut>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { name: "", phone: "", address: "", area: "inside", note: "" },
  });
  useRevalidateOnLang(lang, errors, trigger);
  const area = useWatch({ control, name: "area" });
  const delivery = area === "inside" ? SITE.delivery.insideDhaka : SITE.delivery.outsideDhaka;
  const total = subtotal + delivery;

  const onSubmit = (d: FormOut) => {
    const link = whatsappLink(buildOrderMessage(items, d, delivery));
    window.open(link, "_blank", "noopener");
    setSent({ total, link });
    clear();
  };

  if (sent) {
    return (
      <section className="relative overflow-hidden px-4.5 py-20">
        <div className="orb-backdrop" />
        <div className="card relative mx-auto flex max-w-140 flex-col items-center gap-4 px-7 py-12 text-center shadow-pop">
          <span className="flex size-18 items-center justify-center rounded-full bg-chip text-brand">
            <CircleCheck size={38} />
          </span>
          <h1 className="m-0 font-display text-3xl font-bold">{t({ bn: "ধন্যবাদ! অর্ডার প্রস্তুত", en: "Thank you! Your order is ready" })}</h1>
          <p className="m-0 leading-relaxed text-muted">
            {t({
              bn: `হোয়াটসঅ্যাপে অর্ডারটি পাঠিয়ে দিন (মোট ${taka(sent.total)})। আমরা কল করে অর্ডার নিশ্চিত করব।`,
              en: `Send the order in WhatsApp (total ${taka(sent.total)}). We'll call you to confirm it.`,
            })}
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a href={sent.link} target="_blank" rel="noreferrer" className="btn btn-whatsapp px-6 py-3">
              <WhatsAppIcon size={18} />
              {t({ bn: "হোয়াটসঅ্যাপ আবার খুলুন", en: "Open WhatsApp again" })}
            </a>
            <Link to="/shop" className="btn btn-outline px-6 py-3">
              {t({ bn: "আরও কেনাকাটা করুন", en: "Keep shopping" })}
            </Link>
          </div>
          <p className="m-0 text-sm text-soft">
            {t({ bn: "হোয়াটসঅ্যাপ নেই? কল করুন: ", en: "No WhatsApp? Call: " })}
            <a href={`tel:${SITE.phone}`} className="font-bold text-brand">
              {n(prettyPhone(SITE.phone))}
            </a>
          </p>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="px-4.5 py-24">
        <div className="mx-auto flex max-w-120 flex-col items-center gap-4 rounded-[22px] border-2 border-dashed border-line px-6 py-14 text-center">
          <ShoppingBag size={40} className="text-soft" />
          <h1 className="m-0 text-2xl font-bold">{t({ bn: "কার্ট খালি", en: "Your cart is empty" })}</h1>
          <p className="m-0 text-muted">{t({ bn: "চেকআউটের আগে কিছু পণ্য যোগ করুন।", en: "Add a few products before checking out." })}</p>
          <Link to="/shop" className="btn btn-primary px-6 py-3">
            {t({ bn: "পণ্য দেখুন", en: "Browse products" })}
          </Link>
        </div>
      </section>
    );
  }

  const err = (k: keyof FormIn) => ({ "aria-invalid": !!errors[k], "aria-describedby": `${k}-msg` });

  return (
    <section className="container-site py-10 sm:py-14">
      <Link to="/shop" className="mb-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-soft hover:text-brand">
        <ArrowLeft size={16} />
        {t({ bn: "কেনাকাটায় ফিরে যান", en: "Back to shop" })}
      </Link>
      <h1 className="mt-0 mb-8 font-display text-[clamp(28px,3.6vw,40px)] font-bold">{t({ bn: "চেকআউট", en: "Checkout" })}</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid items-start gap-7 lg:grid-cols-[1.25fr_1fr]">
        <div className="card flex flex-col gap-5 p-6 sm:p-8">
          <h2 className="m-0 text-xl font-bold">{t({ bn: "ডেলিভারির তথ্য", en: "Delivery details" })}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label={t({ bn: "আপনার নাম", en: "Your name" })} error={errors.name?.message}>
              <input id="name" autoComplete="name" className="field" {...err("name")} {...register("name")} />
            </Field>
            <Field id="phone" label={t({ bn: "মোবাইল নম্বর", en: "Mobile number" })} error={errors.phone?.message} hint={t({ bn: "অর্ডার নিশ্চিত করতে কল করা হবে", en: "We'll call to confirm the order" })}>
              <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className="field" {...err("phone")} {...register("phone")} />
            </Field>
          </div>
          <Field id="address" label={t({ bn: "পূর্ণ ঠিকানা", en: "Full address" })} error={errors.address?.message}>
            <textarea id="address" rows={3} autoComplete="street-address" placeholder={t({ bn: "বাসা/রোড, এলাকা, থানা, জেলা", en: "House/road, area, thana, district" })} className="field resize-y" {...err("address")} {...register("address")} />
          </Field>

          <fieldset className="m-0 border-0 p-0">
            <legend className="field-label">{t({ bn: "ডেলিভারি এলাকা", en: "Delivery area" })}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["inside", "outside"] as const).map((a) => (
                <label
                  key={a}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-[1.5px] px-4 py-3.5 transition-colors",
                    area === a ? "border-leaf bg-chip" : "border-line bg-surface hover:border-leaf"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <input type="radio" value={a} className="size-4 accent-leaf dark:accent-leaf-light" {...register("area")} />
                    <span className="font-semibold">{a === "inside" ? t({ bn: "ঢাকার ভেতরে", en: "Inside Dhaka" }) : t({ bn: "ঢাকার বাইরে", en: "Outside Dhaka" })}</span>
                  </span>
                  <span className="font-bold text-brand">{taka(a === "inside" ? SITE.delivery.insideDhaka : SITE.delivery.outsideDhaka)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field id="note" label={t({ bn: "নোট (ঐচ্ছিক)", en: "Note (optional)" })} error={errors.note?.message}>
            <input id="note" placeholder={t({ bn: "যেমন: বিকেলে ডেলিভারি দিন", en: "e.g. deliver in the afternoon" })} className="field" {...err("note")} {...register("note")} />
          </Field>

          <div className="flex items-start gap-3 rounded-2xl bg-surface2 p-4">
            <Banknote size={22} className="mt-0.5 flex-none text-brand" />
            <div>
              <div className="font-bold">{t({ bn: "ক্যাশ অন ডেলিভারি", en: "Cash on delivery" })}</div>
              <div className="text-[14px] text-muted">{t({ bn: "পণ্য হাতে পেয়ে টাকা দিন। অগ্রিম কোনো টাকা লাগবে না।", en: "Pay when the parcel arrives — nothing upfront." })}</div>
            </div>
          </div>
        </div>

        <aside className="card flex flex-col gap-4 p-6 lg:sticky lg:top-24">
          <h2 className="m-0 text-xl font-bold">{t({ bn: "অর্ডার সারসংক্ষেপ", en: "Order summary" })}</h2>
          <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
            {items.map((i) => (
              <li key={`${i.productId}-${i.variant}`} className="flex items-center gap-3">
                <img src={i.product.image} alt="" className="size-14 flex-none rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px] font-bold">{t(i.product.name)}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-[13px] text-soft">{t(i.variantData.label)}</span>
                    <QtyStepper size="sm" min={0} value={i.qty} onChange={(q) => setQty(i.productId, i.variant, q)} />
                  </div>
                </div>
                <span className="font-bold">{taka(i.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="gold-rule" />
          <dl className="m-0 flex flex-col gap-2 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-muted">{t({ bn: "সাবটোটাল", en: "Subtotal" })}</dt>
              <dd className="m-0 font-semibold">{taka(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">{t({ bn: "ডেলিভারি চার্জ", en: "Delivery" })}</dt>
              <dd className="m-0 font-semibold">{taka(delivery)}</dd>
            </div>
            <div className="mt-1 flex justify-between border-t border-line pt-3 text-lg">
              <dt className="font-bold">{t({ bn: "সর্বমোট", en: "Total" })}</dt>
              <dd className="m-0 font-bold text-brand">{taka(total)}</dd>
            </div>
          </dl>
          <button type="submit" disabled={isSubmitting} className="btn btn-whatsapp w-full py-4 text-base">
            <WhatsAppIcon size={20} />
            {t({ bn: "হোয়াটসঅ্যাপে অর্ডার পাঠান", en: "Send order on WhatsApp" })}
          </button>
          <p className="m-0 flex items-center justify-center gap-1.5 text-center text-[13.5px] text-soft">
            <Phone size={14} />
            {t({ bn: "অথবা কল করুন", en: "Or call" })}{" "}
            <a href={`tel:${SITE.phone}`} className="font-bold text-brand">
              {n(prettyPhone(SITE.phone))}
            </a>
          </p>
        </aside>
      </form>
    </section>
  );
};

export default Checkout;
