import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeroBandProps {
  children: ReactNode;
  image?: string;
  className?: string;
  innerClassName?: string;
}

/** Deep-green page header with gold/green glows and an optional blurred photo. */
const HeroBand = ({ children, image, className = "py-10 sm:py-18", innerClassName = "max-w-190 items-center text-center" }: HeroBandProps) => (
  <section className={cn("hero-band px-4.5 sm:px-6", className)}>
    {image && (
      <>
        <div className="absolute -inset-6 z-0 scale-[1.04] blur-[6px]">
          <img src={image} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-0 z-1 bg-[linear-gradient(180deg,rgba(4,31,18,.9)_0%,rgba(6,48,27,.8)_55%,rgba(4,31,18,.93)_100%)]" />
      </>
    )}
    <div className="hero-glow z-1" />
    <div className={cn("relative z-2 mx-auto flex flex-col gap-3 sm:gap-4", innerClassName)}>{children}</div>
  </section>
);

export default HeroBand;
