import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { motion } from "motion/react";
import { DigitalOceanHeaderWordmark } from "./DigitalOceanHeaderWordmark";
import { HeroMatrixPill } from "./HeroMatrixPill";
import { csTooltipDoHero } from "../lib/portfolioTooltip";

const heroPillAccent =
  "inline-flex shrink-0 rounded-full bg-[#00aeef] px-2.5 py-0.5 text-[0.9em] font-semibold leading-tight text-slate-950";

const heroPillSecure =
  "inline-flex shrink-0 items-center gap-1 rounded-full bg-violet-600/90 px-2.5 py-0.5 text-[0.9em] font-semibold leading-tight text-white ring-1 ring-inset ring-violet-300/25";

type HeroStatementProps = {
  className?: string;
  digitalOceanTooltip: ReactNode;
};

export function HeroStatement({
  className = "",
  digitalOceanTooltip,
}: HeroStatementProps) {
  return (
    <motion.div
      className={`max-w-3xl ${className}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
    >
      <p className="font-display flex flex-wrap items-baseline gap-x-1.5 gap-y-2 border-b border-slate-800/55 pb-4 text-xl font-semibold leading-[1.42] text-slate-300 sm:text-2xl md:text-[2.125rem] lg:text-[2.375rem]">
        <span className="text-white">Product designer &amp; builder</span>
        <span>who turns ambiguous,</span>
        <HeroMatrixPill />
        <span>problems into</span>
        <span className={heroPillAccent}>simple</span>
        <span>and</span>
        <span className={heroPillSecure}>
          <Lock className="h-[0.85em] w-[0.85em] shrink-0" strokeWidth={2.25} aria-hidden />
          secure
        </span>
        <span>solutions.</span>
      </p>

      <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-base text-slate-500 sm:text-lg">
        <span>Prev</span>
        <span className="text-slate-600" aria-hidden>
          @
        </span>
        <span className="relative z-[100] inline-flex max-w-full items-center group/do-hero">
          <a
            href="https://www.digitalocean.com"
            target="_blank"
            rel="noreferrer noopener"
            tabIndex={0}
            aria-label="DigitalOcean — previous employer"
            aria-describedby="digitalocean-hero-tooltip"
            className="hero-do-sticker inline-flex max-w-full -rotate-1 items-center gap-2 rounded-lg border border-slate-700/75 bg-slate-900/90 px-2.5 py-1.5 text-sm font-medium text-white shadow-[0_6px_18px_rgba(0,0,0,0.35)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:rotate-0 hover:shadow-[0_8px_22px_rgba(0,0,0,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aeef] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span className="whitespace-nowrap text-xs text-slate-300 sm:text-sm">
              Senior product designer
            </span>
            <DigitalOceanHeaderWordmark className="h-[0.95rem] w-auto max-w-[6.5rem] sm:h-4 sm:max-w-[7.25rem]" />
          </a>
          <span
            id="digitalocean-hero-tooltip"
            role="tooltip"
            className={csTooltipDoHero}
          >
            {digitalOceanTooltip}
          </span>
        </span>
      </p>
    </motion.div>
  );
}