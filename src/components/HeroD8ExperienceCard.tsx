import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const ROLL_MS = 1400;
const TICK_MS = 70;

function D8Face({ value, className }: { value: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M20 3 37 20 20 37 3 20 20 3Z"
        className="fill-[#00aeef]/20 stroke-[#0090c8]"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M20 8 31 20 20 32 9 20 20 8Z"
        className="stroke-[#007daa]/50"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <text
        x="20"
        y="25"
        textAnchor="middle"
        className="fill-[#0369a1] text-[13px] font-bold"
        style={{ fontFamily: "Figtree, system-ui, sans-serif" }}
      >
        {value}
      </text>
    </svg>
  );
}

export function HeroD8ExperienceCard({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [face, setFace] = useState(8);
  const [rolling, setRolling] = useState(false);
  const rollingRef = useRef(false);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const finishRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (tickRef.current) clearInterval(tickRef.current);
    if (finishRef.current) clearTimeout(finishRef.current);
    tickRef.current = null;
    finishRef.current = null;
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const roll = useCallback(() => {
    if (rollingRef.current) return;
    clearTimers();

    if (prefersReducedMotion) {
      setFace(8);
      return;
    }

    rollingRef.current = true;
    setRolling(true);
    tickRef.current = setInterval(() => {
      setFace(1 + Math.floor(Math.random() * 8));
    }, TICK_MS);

    finishRef.current = setTimeout(() => {
      if (tickRef.current) clearInterval(tickRef.current);
      tickRef.current = null;
      setFace(8);
      rollingRef.current = false;
      setRolling(false);
      finishRef.current = null;
    }, ROLL_MS);
  }, [clearTimers, prefersReducedMotion]);

  return (
    <button
      type="button"
      onClick={roll}
      disabled={rolling}
      aria-label={
        rolling
          ? "Rolling the d8 die"
          : "Roll the d8 die — lands on 8 years of product design experience"
      }
      className={`hero-portrait-card flex items-center gap-3 text-left transition-shadow hover:shadow-[0_12px_40px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aeef] focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-wait ${className}`}
    >
      <motion.span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e0f7ff] shadow-inner ring-1 ring-[#00aeef]/25"
        animate={
          rolling && !prefersReducedMotion
            ? {
                rotate: [0, -14, 18, -10, 12, 0],
                scale: [1, 1.08, 0.96, 1.05, 1],
              }
            : { rotate: 0, scale: 1 }
        }
        transition={
          rolling
            ? { duration: ROLL_MS / 1000, ease: "easeInOut" }
            : { duration: 0.2 }
        }
      >
        <D8Face value={face} className="h-9 w-9" />
      </motion.span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold leading-snug text-slate-900">
          8 years of product design experience
        </span>
        <span className="mt-0.5 block text-xs font-medium text-slate-500">
          {rolling ? "Rolling…" : "Tap the die to roll again"}
        </span>
      </span>
    </button>
  );
}