import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const HERO_D8_BOOT_ID = "hero-d8-boot";

export function HeroD8ExperienceCard({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const iframeRef = useRef<{ el: HTMLIFrameElement | null }>({ el: null });
  const slotRef = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);
  const [rolling, setRolling] = useState(false);
  const [ready, setReady] = useState(false);
  const [adoptBoot] = useState(
    () => typeof document !== "undefined" && Boolean(document.getElementById(HERO_D8_BOOT_ID)),
  );

  const iframeSrc = useMemo(() => {
    const base = import.meta.env.BASE_URL || "/";
    const root = base === "./" || base === "." || base === "/" ? "/" : base.endsWith("/") ? base : `${base}/`;
    return `${root}major-dice/hero-d8-chip.html?result=8`;
  }, []);

  useLayoutEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const boot = document.getElementById(HERO_D8_BOOT_ID);
    const iframe =
      boot instanceof HTMLIFrameElement ? boot : slot.querySelector("iframe");
    if (!iframe) return;
    iframeRef.current.el = iframe;
    const absoluteSrc = new URL(iframeSrc, window.location.origin).href;
    if (iframe.id === HERO_D8_BOOT_ID && !iframe.src.includes("hero-d8-chip.html")) {
      iframe.src = absoluteSrc;
    }
    const bootToken = `${Date.now()}-${Math.random()}`;
    iframe.dataset.bootToken = bootToken;

    const place = () => {
      if (iframe.id !== HERO_D8_BOOT_ID) return;
      const box = slot.getBoundingClientRect();
      if (box.width < 1 || box.height < 1) return;
      const size = 3.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      iframe.style.position = "fixed";
      iframe.style.left = `${box.right - size}px`;
      iframe.style.top = `${box.top + box.height / 2 - size / 2}px`;
      iframe.style.width = `${size}px`;
      iframe.style.height = `${size}px`;
      iframe.style.zIndex = "20";
      iframe.style.margin = "0";
      iframe.style.opacity = "1";
      iframe.style.visibility = "visible";
      iframe.style.pointerEvents = "none";
      iframe.style.background = "transparent";
      iframe.style.border = "0";
    };
    place();
    const observer = new ResizeObserver(place);
    let node: Element | null = slot;
    while (node) {
      observer.observe(node);
      node = node.parentElement;
    }
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);

    const kick = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setReady(true);
      setRolling(true);
      iframe.contentWindow?.postMessage({ type: "hero-d8-roll", result: 8 }, "*");
      window.dispatchEvent(new Event("hero-d8-started"));
    };

    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      if (event.data?.type === "hero-d8-ready") kick();
      if (event.data?.type === "hero-d8-roll-complete") setRolling(false);
    };
    window.addEventListener("message", onMessage);
    const hello = () => {
      iframe.contentWindow?.postMessage({ type: "hero-d8-hello" }, "*");
    };
    hello();

    const onLoad = () => {
      iframe.contentWindow?.postMessage({ type: "fate-unlock-audio" }, "*");
      hello();
    };
    iframe.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("message", onMessage);
      iframe.removeEventListener("load", onLoad);
      observer.disconnect();
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
      if (iframe.id !== HERO_D8_BOOT_ID) return;
      /* Strict Mode runs this cleanup immediately after mount. Blanking src
         here aborts the die document (net::ERR_ABORTED) before it can paint.
         Wait a task, and only unload if this card is actually gone. */
      window.setTimeout(() => {
        if (iframe.dataset.bootToken !== bootToken) return;
        if (slot.isConnected) return;
        iframe.style.visibility = "hidden";
        iframe.src = "about:blank";
      }, 0);
    };
  }, [iframeSrc]);

  const roll = useCallback(() => {
    if (rolling || !ready || prefersReducedMotion) return;
    setRolling(true);
    iframeRef.current.el?.contentWindow?.postMessage(
      { type: "hero-d8-roll", result: 8 },
      "*",
    );
  }, [prefersReducedMotion, ready, rolling]);

  return (
    <button
      type="button"
      onClick={roll}
      disabled={rolling || !ready}
      aria-label="Roll the 3D d8 — 8 years of product design experience"
      className={`hero-portrait-card hero-portrait-card--die flex w-fit cursor-default items-center gap-1.5 overflow-visible text-left transition-colors hover:border-slate-600/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aeef]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-default ${className}`}
    >
      <span ref={slotRef} className="hero-portrait-card__die shrink-0 overflow-visible" aria-hidden>
        {adoptBoot ? null : (
          <iframe
            title="3D d8 die"
            src={iframeSrc}
            className="hero-portrait-card__die-frame pointer-events-none border-0 bg-transparent"
            style={{ background: "transparent", colorScheme: "normal" }}
            tabIndex={-1}
            aria-hidden
          />
        )}
        <span className="hero-portrait-card__die-hit" />
      </span>
      <span className="hero-portrait-card__copy shrink-0 leading-snug">
        <span className="hero-portrait-card__copy-lines text-[11px] font-semibold leading-snug text-slate-200">
          <span className="block w-max">years of product</span>
          <span className="mt-px block w-max">design experience</span>
        </span>
      </span>
    </button>
  );
}