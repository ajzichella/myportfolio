import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

const base = import.meta.env.BASE_URL;
const VIDEO_SRC = `${base}case-studies/custom-roles/custom-roles-loop.mp4`;
const POSTER_SRC = `${base}case-studies/custom-roles/custom-roles-poster.jpg`;

/** Remotion-rendered loop of the Figma "Create custom role" flow (source in /video). */
export function CustomRolesCardVisual({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div
      className={cn(
        "case-study-card-visual relative aspect-[5/4] w-full max-w-[min(100%,560px)] lg:ml-auto",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -inset-3 rounded-2xl opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 72% 42%, rgb(0 174 239 / 0.2) 0%, rgb(0 80 200 / 0.07) 45%, transparent 72%)",
        }}
        aria-hidden
      />
      <video
        ref={videoRef}
        className="relative h-full w-full rounded-xl border border-slate-700/40 object-cover shadow-[0_20px_50px_rgb(0_0_0/0.45)]"
        src={reduceMotion ? undefined : VIDEO_SRC}
        poster={POSTER_SRC}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Animated walkthrough: selecting Projects create and update permissions, the summary updating, then adding three required permissions and advancing to Assign role"
      />
    </div>
  );
}
