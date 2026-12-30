import { useCallback, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";
import { CHESTER_POP_SRC, CHESTER_POP_STILL_SRC } from "./emphasisShared";
import { EmphasisDialogWords } from "./EmphasisDialogWords";

const CHESTER_POP_CYCLE_SEC = 0.34;

export type CaseStudyChesterDialogProps = {
  /** Short RPG nameplate label (e.g. “Roadmap advocacy”). */
  eyebrow: string;
  children: ReactNode;
  className?: string;
};

/**
 * Clickable Chester dialog for case-study callouts: word reveal on scroll,
 * Chester pops while lines animate (or on portrait hover), click to replay.
 */
export function CaseStudyChesterDialog({
  eyebrow,
  children,
  className,
}: CaseStudyChesterDialogProps) {
  const reduceMotion = useReducedMotion();
  const [textRevealing, setTextRevealing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const isPopping = !reduceMotion && (textRevealing || hovered);

  const popTransition = {
    duration: CHESTER_POP_CYCLE_SEC,
    repeat: Infinity,
    ease: "steps(2)" as const,
  };

  const handleRevealStart = useCallback(() => setTextRevealing(true), []);
  const handleRevealComplete = useCallback(() => setTextRevealing(false), []);

  const handleDialogReplay = useCallback(() => {
    setTextRevealing(false);
    setReplayKey((key) => key + 1);
  }, []);

  return (
    <div className={cn("emphasis-chester-pop relative", className)}>
      <div
        className="emphasis-chester-pop__dialog"
        role="group"
        aria-label={eyebrow}
        onClick={handleDialogReplay}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleDialogReplay();
          }
        }}
        tabIndex={0}
      >
        <p className="emphasis-chester-pop__tab">{eyebrow}</p>
        <div className="emphasis-chester-pop__dialog-body">
          <div className="emphasis-chester-pop__inner">
            <motion.img
              src={isPopping ? CHESTER_POP_SRC : CHESTER_POP_STILL_SRC}
              alt=""
              width={99}
              height={109}
              decoding="async"
              aria-hidden
              className="emphasis-chester-pop__cat"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              animate={
                isPopping
                  ? { scaleY: [1, 1.08, 1], scaleX: [1, 0.97, 1] }
                  : { scaleX: 1, scaleY: 1 }
              }
              transition={isPopping ? popTransition : { duration: 0.15 }}
              style={{ transformOrigin: "50% 88%" }}
            />
            <div className="emphasis-chester-pop__copy">
              <EmphasisDialogWords
                className="emphasis-chester-pop__quote"
                replay={replayKey}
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