import React from "react";
import { motion, useReducedMotion } from "motion/react";
import Megaphone from "lucide-react/icons/megaphone";
import { cn } from "../../lib/utils";
import { EmphasisAuroraCanvas } from "./EmphasisAuroraCanvas";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
};

export type CaseStudyEmphasisProps = {
  /** Short uppercase label above the main line */
  eyebrow: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
};

/**
 * Pull-quote style band for case studies — minimal copy over a soft animated aurora.
 */
export function CaseStudyEmphasis({
  eyebrow,
  children,
  className,
  id,
}: CaseStudyEmphasisProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      {...fadeUp}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      id={id}
      className={cn("relative w-full min-w-0", className)}
      aria-label={eyebrow}
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#00aeef]/18 bg-slate-950/50 shadow-[0_0_48px_-20px_rgba(0,174,239,0.35)] ring-1 ring-inset ring-white/[0.07] backdrop-blur-[6px]">
        <EmphasisAuroraCanvas paused={!!reduceMotion} />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950/75 via-slate-950/55 to-[#050814]/80"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-24 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[#00aeef]/10 blur-3xl"
          aria-hidden
        />

        <div className="relative z-[1] flex gap-4 px-5 py-7 sm:gap-5 sm:px-8 sm:py-9 md:px-10">
          <div
            className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00aeef]/25 bg-[#00aeef]/[0.08] text-accent-readable ring-1 ring-inset ring-white/[0.06]"
            aria-hidden
          >
            <Megaphone className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.1} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent-readable sm:text-xs">
              {eyebrow}
            </p>
            <p className="mt-2.5 max-w-3xl text-base font-medium leading-relaxed text-slate-100 sm:text-lg sm:leading-relaxed md:text-[1.125rem]">
              {children}
            </p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}