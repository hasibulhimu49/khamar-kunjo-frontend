import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Accordion row (button + region). */
const FaqItem = ({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="card overflow-hidden shadow-none">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-4 px-5.5 py-4.5 text-left text-[16.5px] font-bold text-ink"
        >
          {q}
          <ChevronDown size={20} className={cn("flex-none text-muted transition-transform", open && "rotate-180 text-brand")} />
        </button>
      </h3>
      <div id={id} role="region" hidden={!open} className="px-5.5 pb-5 text-[15.5px] leading-relaxed text-muted">
        {a}
      </div>
    </div>
  );
};

export default FaqItem;
