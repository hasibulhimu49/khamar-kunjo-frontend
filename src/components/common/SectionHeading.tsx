import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  highlight?: string;
  lead?: string;
  align?: "center" | "left";
  className?: string;
}

/** Eyebrow chip + display heading (+ gradient highlight) + optional lead. */
const SectionHeading = ({ icon, eyebrow, title, highlight, lead, align = "center", className }: SectionHeadingProps) => (
  <div className={cn(align === "center" && "mx-auto text-center", "max-w-170", className)}>
    {eyebrow && (
      <div className={cn("eyebrow", align === "center" && "mx-auto")}>
        {icon}
        {eyebrow}
      </div>
    )}
    <h2 className="mt-4 mb-3 font-display text-[clamp(26px,3.8vw,44px)] leading-[1.2] font-bold tracking-[-0.01em] text-balance text-ink">
      {title} {highlight && <span className="text-grad">{highlight}</span>}
    </h2>
    {lead && <p className="m-0 text-[15.5px] leading-relaxed sm:text-[16.5px] text-pretty text-muted">{lead}</p>}
  </div>
);

export default SectionHeading;
