import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

const base = import.meta.env.BASE_URL;

const FRAMES = [
  {
    src: `${base}case-studies/custom-roles/create-cr-related.png`,
    alt: "Custom role creation flow on step two: selecting granular permissions with live summary sidebar",
  },
  {
    src: `${base}case-studies/custom-roles/create-cr-required.png`,
    alt: "Required permissions modal during custom role creation, explaining dependencies before continue",
  },
] as const;

const FRAME_MS = 4800;

type CustomRolesCardVisualProps = {
  className?: string;
  paused?: boolean;
  onOpen?: (src: string, alt: string) => void;
};

/** Right-aligned loop from IAM RBAC Figma — permissions step ↔ required-permissions modal. */
export function CustomRolesCardVisual({
  className = "",
  paused = false,
  onOpen,
}: CustomRolesCardVisualProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % FRAMES.length);
    }, FRAME_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  const frame = FRAMES[index];

  return (
    <div
      className={cn(
        "case-study-card-visual case-study-card-visual--custom-roles relative aspect-[5/4] w-full max-w-[min(100%,540px)] lg:ml-auto",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -inset-3 rounded-2xl opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 72% 42%, rgb(0 174 239 / 0.22) 0%, rgb(0 80 200 / 0.08) 45%, transparent 72%)",
        }}
        aria-hidden
      />
      <motion.div
        className="relative h-full w-full overflow-hidden rounded-xl border border-slate-700/40 bg-[#0b1628] shadow-[0_20px_50px_rgb(0_0_0/0.45)]"
        animate={
          reduceMotion || paused
            ? undefined
            : {
                y: [0, -6, 0],
              }
        }
        transition={
          reduceMotion || paused
            ? undefined
            : { duration: 7, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.button
            key={frame.src}
            type="button"
            className="absolute inset-0 h-full w-full cursor-zoom-in border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aeef] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            onClick={() => onOpen?.(frame.src, frame.alt)}
            aria-label={`Open larger view: ${frame.alt}`}
          >
            <img
              src={frame.src}
              alt={frame.alt}
              className="h-full w-full object-cover object-top"
              draggable={false}
            />
          </motion.button>
        </AnimatePresence>
        {!reduceMotion && (
          <motion.span
            key={index}
            className="pointer-events-none absolute bottom-3 right-3 h-1.5 w-8 overflow-hidden rounded-full bg-slate-900/55"
            aria-hidden
          >
            <motion.span
              className="block h-full rounded-full bg-[#00aeef]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: FRAME_MS / 1000, ease: "linear" }}
            />
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}