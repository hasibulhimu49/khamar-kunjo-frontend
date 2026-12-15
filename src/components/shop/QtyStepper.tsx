import { Minus, Plus } from "lucide-react";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { MAX_QTY } from "@/stores/cartStore";

interface QtyStepperProps {
  value: number;
  onChange: (qty: number) => void;
  min?: number;
  size?: "sm" | "md";
  label?: string;
}

const QtyStepper = ({ value, onChange, min = 1, size = "md", label }: QtyStepperProps) => {
  const { t, n } = useT();
  const btn = cn("flex items-center justify-center rounded-full text-ink transition-colors hover:bg-chip hover:text-brand disabled:opacity-40", size === "sm" ? "size-8" : "size-10");
  return (
    <div role="group" aria-label={label ?? t({ bn: "পরিমাণ", en: "Quantity" })} className="inline-flex items-center rounded-full border border-line bg-surface p-0.5">
      <button type="button" className={btn} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={t({ bn: "কমান", en: "Decrease" })}>
        <Minus size={size === "sm" ? 14 : 16} />
      </button>
      <span aria-live="polite" className={cn("text-center font-bold tabular-nums", size === "sm" ? "w-7 text-sm" : "w-9 text-base")}>
        {n(value)}
      </span>
      <button type="button" className={btn} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} aria-label={t({ bn: "বাড়ান", en: "Increase" })}>
        <Plus size={size === "sm" ? 14 : 16} />
      </button>
    </div>
  );
};

export default QtyStepper;
