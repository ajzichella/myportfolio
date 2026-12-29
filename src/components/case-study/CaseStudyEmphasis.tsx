import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { chesterOrange } from "../../lib/brandGradient";
import { cn } from "../../lib/utils";
import { EmphasisAuroraCanvas } from "./EmphasisAuroraCanvas";

const base = import.meta.env.BASE_URL;

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export type CaseStudyEmphasisProps = {
  /** Short uppercase label above the main line */
  eyebrow: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
};

/**
 * High-contrast pull-quote band — warm Chester orange + pixel cat, not case-study-card glass.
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
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      id={id}
      className={cn("case-study-emphasis relative w-full min-w-0", className)}
      aria-label={eyebrow}
    >
      <div className="case-study-emphasis__shell relative overflow-hidden">
        <EmphasisAuroraCanvas paused={!!reduceMotion} />
        <div className="case-study-emphasis__ember-sweep pointer-events-none absolute inset-0" aria-hidden />

        <div className="relative z-[1] grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-7 md:p-9">
          <div className="case-study-emphasis__cat-stage relative mx-auto flex flex-col items-center sm:mx-0">
            <motion.div
              className="case-study-emphasis__cat-glow pointer-events-none absolute inset-0 rounded-full"
              aria-hidden
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.55, 0.95, 0.55],
                      scale: [0.92, 1.06, 0.92],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <motion.img
              src={`${base}ddos-orange-cat-trot.gif`}
              alt=""
              width={72}
              height={72}
              decoding="async"
              className="case-study-emphasis__cat-hero relative z-[1] h-[4.5rem] w-[4.5rem] object-contain [image-rendering:pixelated] motion-reduce:translate-y-0"
              aria-hidden
              animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <span
              className="mt-2 max-w-[7rem] text-center text-[0.65rem] font-semibold uppercase leading-tight tracking-[0.14em]"
              style={{ color: chesterOrange.hoverText }}
            >
              Orange cat on your side
            </span>
          </div>

          <div className="min-w-0 text-center sm:text-left">
            <p
              className="text-[0.68rem] font-bold uppercase tracking-[0.16em] sm:text-xs"
              style={{ color: chesterOrange.text }}
            >
              {eyebrow}
            </p>
            <p className="mt-3 text-lg font-semibold leading-snug text-white sm:text-xl sm:leading-snug md:text-[1.35rem] md:leading-snug">
              {children}
            </p>
          </div>
        </div>

        <div className="case-study-emphasis__cat-track" aria-hidden>
          <img
            src={`${base}ddos-orange-cat-trot.gif`}
            alt=""
            width={28}
            height={28}
            decoding="async"
            className="case-study-emphasis__cat-walker h-7 w-7 object-contain [image-rendering:pixelated]"
          />
        </div>
      </div>
    </motion.aside>
  );
}