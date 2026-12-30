import { useCallback, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";
import { CALLOUT_MASCOT_POP_SRC, CALLOUT_MASCOT_STILL_SRC } from "./calloutShared";
import { CalloutDialogWords } from "./CalloutDialogWords";

const MASCOT_POP_CYCLE_SEC = 0.34;

export type CaseStudyCalloutProps = {
  /** Short label on the RPG nameplate (e.g. “Roadmap advocacy”). */
  eyebrow: string;
  children: ReactNode;
  className?: string;
};

/**
 * Reusable case-study callout: RPG dialog, animated copy, mascot reacts while
 * lines reveal (or on mascot hover). Click the box to replay the line.
 */
export function CaseStudyCallout({ eyebrow, children, className }: CaseStudyCalloutProps) {
  const reduceMotion = useReducedMotion();
  const [textRevealing, setTextRevealing] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const isPopping = !reduceMotion && (textRevealing || hovered);

  const popTransition = {
    duration: MASCOT_POP_CYCLE_SEC,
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
    <div className={cn("case-study-callout relative", className)}>
      <div
        className="case-study-callout__dialog"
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
        <p className="case-study-callout__tab">{eyebrow}</p>
        <div className="case-study-callout__dialog-body">
          <div className="case-study-callout__inner">
            <motion.img
              src={isPopping ? CALLOUT_MASCOT_POP_SRC : CALLOUT_MASCOT_STILL_SRC}
              alt=""
              width={99}
              height={109}
              decoding="async"
              aria-hidden
              className="case-study-callout__mascot"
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
            <div className="case-study-callout__copy">
              <CalloutDialogWords
                className="case-study-callout__quote"
                replay={replayKey}
                onRevealStart={handleRevealStart}
                onRevealComplete={handleRevealComplete}
              >
                {children}
              </CalloutDialogWords>
              <span
                className={`case-study-callout__advance${textRevealing ? " case-study-callout__advance--hidden" : ""}`}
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