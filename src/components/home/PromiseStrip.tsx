import { Fish, Handshake, House, Sprout, Truck } from "lucide-react";
import { PROMISES } from "@/constants/site";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ICONS = { sprout: Sprout, home: House, fish: Fish, handshake: Handshake, truck: Truck };

/** The five promises from the product banner, as a card row. */
const PromiseStrip = ({ className }: { className?: string }) => {
  const { t } = useT();
  return (
    <ul className={cn("card m-0 grid list-none grid-cols-2 gap-x-2 gap-y-3.5 p-4 sm:grid-cols-3 sm:gap-y-5 sm:p-5 lg:grid-cols-5 lg:divide-x lg:divide-line lg:p-6", className)}>
      {PROMISES.map((p, i) => {
        const Icon = ICONS[p.icon];
        return (
          <li key={p.icon} className={cn("flex items-center gap-2.5 sm:flex-col sm:px-3 sm:text-center", i === 4 && "col-span-2 sm:col-span-1")}>
            <span className="flex size-10 flex-none items-center justify-center rounded-full bg-forest text-gold-light ring-4 ring-chip sm:size-12">
              <Icon size={20} />
            </span>
            <span className="text-[13px] leading-snug font-semibold text-ink sm:text-[14.5px]">{t(p.label)}</span>
          </li>
        );
      })}
    </ul>
  );
};

export default PromiseStrip;
