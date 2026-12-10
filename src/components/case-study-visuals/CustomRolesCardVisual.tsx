import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { cn } from "../../lib/utils";

const base = import.meta.env.BASE_URL;
const WEBM_SRC = `${base}case-studies/custom-roles/custom-roles-loop.webm`;
const MP4_SRC = `${base}case-studies/custom-roles/custom-roles-loop.mp4`;
const POSTER_SRC = `${base}case-studies/custom-roles/custom-roles-poster.jpg`;

/** Remotion-rendered loop of the Figma "Create custom role" step (source in /video). */
export function CustomRolesCardVisual({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion() ?? false;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [userPlaying, setUserPlaying] = useState(false);
  const shouldPlay = !reduceMotion || userPlaying;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!shouldPlay) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [shouldPlay]);

  return (
    <div className={cn("case-study-card-visual relative h-full w-full overflow-hidden bg-white", className)}>
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={POSTER_SRC}
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Animated walkthrough of creating a DigitalOcean custom role: naming it, selecting Projects create and update permissions while the summary updates, then clicking Continue"
      >
        <source src={MP4_SRC} type='video/mp4; codecs="avc1.640020"' />
        <source src={WEBM_SRC} type='video/webm; codecs="vp9"' />
      </video>
      {reduceMotion && (
        <button
          type="button"
          onClick={() => setUserPlaying((playing) => !playing)}
          aria-label={userPlaying ? "Pause animation" : "Play animation"}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#031B4E]/80 text-white shadow-md transition hover:bg-[#031B4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aeef]"
        >
          {userPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}
