import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { chesterOrange } from "../../lib/brandGradient";
import type { EmphasisVariantBodyProps } from "./emphasisShared";
import {
  CHESTER_POP_SRC,
  CHESTER_POP_STILL_SRC,
  EMPHASIS_CAT_SRC,
} from "./emphasisShared";
import { EmphasisDialogWords } from "./EmphasisDialogWords";

const CHESTER_POP_CYCLE_SEC = 0.34;

export function EmphasisChesterPopNote({ eyebrow, children }: EmphasisVariantBodyProps) {
  const reduceMotion = useReducedMotion();
  const [textRevealing, setTextRevealing] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isPopping = !reduceMotion && (textRevealing || hovered);

  const popTransition = {
    duration: CHESTER_POP_CYCLE_SEC,
    repeat: Infinity,
    ease: "steps(2)" as const,
  };

  const handleRevealStart = useCallback(() => setTextRevealing(true), []);
  const handleRevealComplete = useCallback(() => setTextRevealing(false), []);

  return (
    <div
      className="emphasis-chester-pop relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false);
      }}
    >
      <div className="emphasis-chester-pop__halftone pointer-events-none absolute inset-0 rounded-2xl" aria-hidden />
      <div className="emphasis-chester-pop__layout">
        <section className="emphasis-chester-pop__cat-stage" aria-label="Chester">
          <motion.div
            className="emphasis-chester-pop__cat-slot"
            animate={
              isPopping ? { scaleY: [1, 1.08, 1], scaleX: [1, 0.97, 1] } : { scaleX: 1, scaleY: 1 }
            }
            transition={isPopping ? popTransition : { duration: 0.15 }}
            style={{ transformOrigin: "50% 82%" }}
          >
            <img
              src={isPopping ? CHESTER_POP_SRC : CHESTER_POP_STILL_SRC}
              alt=""
              width={99}
              height={109}
              decoding="async"
              aria-hidden
              className="emphasis-chester-pop__cat"
            />
          </motion.div>
        </section>

        <div className="emphasis-chester-pop__speech">
          <span className="emphasis-chester-pop__neck" aria-hidden />
          <span className="emphasis-chester-pop__neck emphasis-chester-pop__neck--lip" aria-hidden />
          <div className="emphasis-chester-pop__dialog" role="group" aria-label={eyebrow}>
            <div className="emphasis-chester-pop__nameplate">
              <p className="emphasis-chester-pop__eyebrow">{eyebrow}</p>
            </div>
            <div className="emphasis-chester-pop__dialog-body">
              <EmphasisDialogWords
                className="emphasis-chester-pop__quote"
                onRevealStart={handleRevealStart}
                onRevealComplete={handleRevealComplete}
              >
                {children}
              </EmphasisDialogWords>
              <span
                className={`emphasis-chester-pop__advance${textRevealing ? " emphasis-chester-pop__advance--hidden" : ""}`}
                aria-hidden
              >
                ▼
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EmphasisComicBubble({ eyebrow, children }: EmphasisVariantBodyProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="emphasis-comic relative pt-12 sm:pt-14">
      <div className="emphasis-comic__halftone pointer-events-none absolute inset-0 rounded-2xl" aria-hidden />
      <motion.img
        src={EMPHASIS_CAT_SRC}
        alt=""
        width={64}
        height={64}
        decoding="async"
        aria-hidden
        className="emphasis-comic__cat z-[2] h-16 w-16 object-contain [image-rendering:pixelated]"
        animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
        transition={
          reduceMotion ? undefined : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.div
        className="emphasis-comic__bubble relative z-[1]"
        initial={false}
        whileHover={reduceMotion ? undefined : { y: -2 }}
      >
        <p className="emphasis-comic__eyebrow">{eyebrow}</p>
        <p className="emphasis-comic__quote">{children}</p>
      </motion.div>
    </div>
  );
}

export function EmphasisCatPillar({ eyebrow, children }: EmphasisVariantBodyProps) {
  return (
    <div className="emphasis-pillar">
      <div className="emphasis-pillar__stripe" aria-hidden>
        <img
          src={EMPHASIS_CAT_SRC}
          alt=""
          width={56}
          height={56}
          decoding="async"
          className="emphasis-pillar__cat h-14 w-14 object-contain [image-rendering:pixelated]"
        />
      </div>
      <div className="emphasis-pillar__body">
        <p className="emphasis-pillar__eyebrow">{eyebrow}</p>
        <p className="emphasis-pillar__quote">{children}</p>
      </div>
    </div>
  );
}

export function EmphasisSkewPlacard({ eyebrow, children }: EmphasisVariantBodyProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="emphasis-placard"
      animate={
        reduceMotion
          ? undefined
          : {
              boxShadow: [
                "6px 6px 0 #ea580c",
                "9px 9px 0 rgb(255 159 64 / 0.85)",
                "6px 6px 0 #ea580c",
              ],
            }
      }
      transition={
        reduceMotion ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <div className="emphasis-placard__hazard" aria-hidden />
      <div className="emphasis-placard__inner">
        <p className="emphasis-placard__eyebrow">{eyebrow}</p>
        <p className="emphasis-placard__quote">{children}</p>
      </div>
    </motion.div>
  );
}

export function EmphasisStickyNote({ eyebrow, children }: EmphasisVariantBodyProps) {
  return (
    <div className="emphasis-notes">
      <div className="emphasis-notes__tape" aria-hidden />
      <div className="emphasis-notes__back" aria-hidden />
      <motion.div
        className="emphasis-notes__front"
        whileHover={{ rotate: -0.5, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
      >
        <p className="emphasis-notes__eyebrow">{eyebrow}</p>
        <p className="emphasis-notes__quote">{children}</p>
        <p
          className="emphasis-notes__signoff mt-4 text-right text-sm font-semibold"
          style={{ color: chesterOrange.icon }}
        >
          — AJ
        </p>
      </motion.div>
    </div>
  );
}