import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Lock from "lucide-react/icons/lock";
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

  const clear = () => {
    setActive(false);
    setZone(null);
  };

  useEffect(() => {
    if (!zone) return;
    const onMove = (event: PointerEvent) => {
      const inside =
        event.clientX >= zone.left &&
        event.clientX <= zone.left + zone.width &&
        event.clientY >= zone.top &&
        event.clientY <= zone.top + zone.height;
      if (!inside) clear();
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [zone]);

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
      onBlur={clear}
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
      {zone &&
        createPortal(
          <span
            className="hero-simple__catch"
            style={{ left: zone.left, top: zone.top, width: zone.width, height: zone.height }}
            onMouseLeave={clear}
          />,
          document.body,
        )}
    </span>
  );
}

type HeroStatementProps = {
  className?: string;
  digitalOceanTooltip: ReactNode;
};

/** Same word-by-word blur as production `BlurText` (30ms stagger, top, 0.15s steps). */
const WORD_DELAY_MS = 30;
const STEP_DURATION = 0.15;

function BlurWord({
  index,
  className = "",
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const from = { filter: "blur(10px)", opacity: 0, y: -50 };
  const to = [
    { filter: "blur(5px)", opacity: 0.5, y: 5 },
    { filter: "blur(0px)", opacity: 1, y: 0 },
  ];

  return (
    <motion.span
      className={`inline-block will-change-[transform,filter,opacity] ${className}`}
      initial={reduceMotion ? false : from}
      animate={{
        filter: [from.filter, ...to.map((step) => step.filter)],
        opacity: [from.opacity, ...to.map((step) => step.opacity)],
        y: [from.y, ...to.map((step) => step.y)],
      }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: STEP_DURATION * to.length,
              times: [0, 0.5, 1],
              delay: (index * WORD_DELAY_MS) / 1000,
              ease: (t: number) => t,
            }
      }
    >
      {children}
    </motion.span>
  );
}

export function HeroStatement({
  className = "",
  digitalOceanTooltip,
}: HeroStatementProps) {
  const reduceMotion = useReducedMotion();
  const lead = ["Product", "designer", "&", "builder"];
  const middle = ["who", "turns", "ambiguous,"];
  const tail = ["problems", "into"];

  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="font-display flex flex-wrap items-baseline gap-x-1.5 gap-y-2 overflow-visible pb-4 text-lg font-semibold leading-normal text-slate-300 sm:text-xl md:text-[1.9375rem] lg:text-[2.125rem]">
        {lead.map((word, index) => (
          <BlurWord key={word} index={index} className="font-semibold text-white">
            {word}
          </BlurWord>
        ))}
        {middle.map((word, index) => (
          <BlurWord key={word} index={lead.length + index} className="font-normal">
            {word}
          </BlurWord>
        ))}
        <BlurWord index={lead.length + middle.length}>
          <HeroMatrixPill />
        </BlurWord>
        {tail.map((word, index) => (
          <BlurWord
            key={word}
            index={lead.length + middle.length + 1 + index}
            className="font-normal"
          >
            {word}
          </BlurWord>
        ))}
        <BlurWord index={lead.length + middle.length + 1 + tail.length}>
          <HeroSimpleWord />
        </BlurWord>
        <BlurWord index={lead.length + middle.length + tail.length + 2} className="font-normal">
          and
        </BlurWord>
        <BlurWord index={lead.length + middle.length + tail.length + 3}>
          <span className="hero-accent hero-accent--secure" tabIndex={0}>
            <Lock
              className="hero-accent-lock h-[0.85em] w-[0.85em] shrink-0"
              strokeWidth={2.25}
              aria-hidden
            />
            secure
          </span>
        </BlurWord>
        <BlurWord index={lead.length + middle.length + tail.length + 4} className="font-normal">
          scalable
        </BlurWord>
        <BlurWord index={lead.length + middle.length + tail.length + 5} className="font-normal">
          solutions.
        </BlurWord>
      </p>
      <motion.div
        aria-hidden
        className="h-px w-full origin-left bg-slate-800"
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.28, delay: 0.08, ease: "easeOut" }
        }
      />

      <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-base text-slate-500 sm:text-lg">
        <span className="text-[14pt]">Prev</span>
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
    </div>
  );
}