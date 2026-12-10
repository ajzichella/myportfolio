import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

export function HeroD8ExperienceCard({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [rolling, setRolling] = useState(false);
  const [ready, setReady] = useState(false);

  const iframeSrc = useMemo(() => {
    const base = import.meta.env.BASE_URL || "/";
    const root = base.endsWith("/") ? base : `${base}/`;
    return `${root}major-dice/hero-d8-chip.html?result=8`;
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "hero-d8-ready") setReady(true);
      if (event.data?.type === "hero-d8-roll-complete") setRolling(false);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const unlock = () => {
      iframe.contentWindow?.postMessage({ type: "fate-unlock-audio" }, "*");
    };
    iframe.addEventListener("load", unlock);
    return () => iframe.removeEventListener("load", unlock);
  }, [iframeSrc]);

  const roll = useCallback(() => {
    if (rolling || !ready || prefersReducedMotion) return;
    setRolling(true);
    iframeRef.current?.contentWindow?.postMessage(
      { type: "hero-d8-roll", result: 8 },
      "*",
    );
    window.setTimeout(() => setRolling(false), 3200);
  }, [prefersReducedMotion, ready, rolling]);

  return (
    <button
      type="button"
      onClick={roll}
      disabled={rolling || !ready}
      aria-label="Roll the 3D d8 — 8 years of product design experience"
      className={`hero-portrait-card hero-portrait-card--die flex items-center gap-1.5 overflow-visible text-left transition-colors hover:border-slate-600/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aeef]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-wait ${className}`}
    >
      <span className="hero-portrait-card__die relative shrink-0 overflow-visible" aria-hidden>
        <iframe
          ref={iframeRef}
          title="3D d8 die"
          src={iframeSrc}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[4.25rem] w-[4.25rem] -translate-x-1/2 -translate-y-1/2 border-0 bg-transparent"
          style={{ background: "transparent", colorScheme: "normal" }}
          tabIndex={-1}
          aria-hidden
        />
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[11px] font-semibold text-slate-200">
          8 years of product design experience
        </span>
        {!prefersReducedMotion && (
          <span className="mt-0.5 block text-[10px] text-slate-500">
            {rolling ? "Rolling…" : "Roll the die"}
          </span>
        )}
      </span>
    </button>
  );
}