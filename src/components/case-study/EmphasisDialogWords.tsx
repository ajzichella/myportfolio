import { isValidElement, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import BlurText from "../BlurText";

function dialogTextFromChildren(children: ReactNode): string {
  if (typeof children === "string") return children.trim();
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) {
    return children
      .map((child) => dialogTextFromChildren(child))
      .join("")
      .trim();
  }
  if (isValidElement(children) && children.props.children) {
    return dialogTextFromChildren(children.props.children as ReactNode);
  }
  return "";
}

export function EmphasisDialogWords({
  children,
  className,
  variant = "default",
  onRevealStart,
  onRevealComplete,
  replay = 0,
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "rpg";
  onRevealStart?: () => void;
  onRevealComplete?: () => void;
  replay?: number;
}) {
  const text = dialogTextFromChildren(children);
  const reduceMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const startedRef = useRef(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (replay > 0) {
      setRevealed(false);
    }
  }, [replay]);

  const handleRevealComplete = useCallback(() => {
    setRevealed(true);
    onRevealComplete?.();
  }, [onRevealComplete]);

  useEffect(() => {
    if (!onRevealStart || !hostRef.current) return;
    const node = hostRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          onRevealStart();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [onRevealStart, text]);

  useEffect(() => {
    if (replay <= 0) return;
    onRevealStart?.();
  }, [replay, onRevealStart]);

  if (!text) return null;

  const rpg = variant === "rpg";

  if (reduceMotion || revealed) {
    return (
      <div ref={hostRef}>
        <p className={className}>{text}</p>
      </div>
    );
  }

  return (
    <div ref={hostRef}>
      <BlurText
        key={replay}
        text={text}
        className={className}
        animateBy="words"
        direction="bottom"
        delay={rpg ? 48 : 55}
        stepDuration={rpg ? 0.1 : 0.14}
        threshold={0.2}
        animationFrom={
          rpg ? { opacity: 0, y: 5 } : { opacity: 0, y: 8, filter: "blur(4px)" }
        }
        animationTo={
          rpg ? [{ opacity: 1, y: 0 }] : [{ opacity: 1, y: 0, filter: "blur(0px)" }]
        }
        onAnimationComplete={handleRevealComplete}
      />
    </div>
  );
}