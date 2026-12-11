import { useEffect, useState, type ReactNode } from "react";
import { Lock } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { DigitalOceanHeaderWordmark } from "./DigitalOceanHeaderWordmark";
import { HeroMatrixPill } from "./HeroMatrixPill";
import { csTooltipDoHero } from "../lib/portfolioTooltip";

const SIMPLE_LETTERS = [
  { ch: "s", drop: false },
  { ch: "i", drop: true },
  { ch: "m", drop: false },
  { ch: "p", drop: false },
  { ch: "l", drop: false },
  { ch: "e", drop: true },
] as const;

function HeroSimpleWord() {
  const [active, setActive] = useState(false);
  const [zone, setZone] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  return (
    <span
      className={active ? "hero-simple is-active" : "hero-simple"}
      tabIndex={0}
      onMouseEnter={(event) => {
        if (!active) {
          const box = event.currentTarget.getBoundingClientRect();
          setZone({
            left: box.left,
            top: box.top - 6,
            width: box.width,
            height: box.height + 12,
          });
        }
        setActive(true);
      }}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <span className="sr-only">simple</span>
      <span className="hero-simple__word" aria-hidden>
        {SIMPLE_LETTERS.map((letter) => (
          <span
            key={letter.ch}
            className={letter.drop ? "hero-simple__slot hero-simple__slot--drop" : "hero-simple__slot"}
          >
            <span className="hero-simple__glyph">{letter.ch}</span>
          </span>
        ))}
      </span>
      {active && zone && (
        <span
          className="hero-simple__catch"
          style={{ left: zone.left, top: zone.top, width: zone.width, height: zone.height }}
          onMouseLeave={() => {
            setActive(false);
            setZone(null);
          }}
        />
      )}
    </span>
  );
}

type HeroStatementProps = {
  className?: string;
  digitalOceanTooltip: ReactNode;
};

export function HeroStatement({
  className = "",
  digitalOceanTooltip,
}: HeroStatementProps) {
  const reduceMotion = useReducedMotion();
  const [dieIn, setDieIn] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setDieIn(true);
      return;
    }
    const start = () => setDieIn(true);
    window.addEventListener("hero-d8-started", start);
    const fallback = window.setTimeout(start, 900);
    return () => {
      window.removeEventListener("hero-d8-started", start);
      window.clearTimeout(fallback);
    };
  }, [reduceMotion]);

  return (
    <motion.div
      className={`max-w-3xl ${className}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
    >
      <p className="font-display flex flex-wrap items-baseline gap-x-1.5 gap-y-2 overflow-visible pb-4 text-lg font-semibold leading-normal text-slate-300 sm:text-xl md:text-[1.9375rem] lg:text-[2.125rem]">
        <span className="font-semibold text-white">Product designer &amp; builder</span>
        <span className="font-normal">who turns ambiguous,</span>
        <HeroMatrixPill />
        <span className="font-normal">problems into</span>
        <HeroSimpleWord />
        <span className="font-normal">and</span>
        <span className="hero-accent hero-accent--secure" tabIndex={0}>
          <Lock
            className="hero-accent-lock h-[0.85em] w-[0.85em] shrink-0"
            strokeWidth={2.25}
            aria-hidden
          />
          secure
        </span>
        <span className="font-normal">solutions.</span>
      </p>
      <motion.div
        aria-hidden
        className="h-px w-full origin-left bg-slate-800"
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={reduceMotion || dieIn ? { scaleX: 1 } : { scaleX: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.38, delay: 0.08, ease: "easeOut" }
        }
      />

      <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-base text-slate-500 sm:text-lg">
        <span>Prev</span>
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