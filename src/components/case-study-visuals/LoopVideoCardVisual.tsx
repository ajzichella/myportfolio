import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { cn } from "../../lib/utils";
import { LOOP_VIDEO_VERSIONS } from "./loopVideoVersions";

const base = import.meta.env.BASE_URL;

export type LoopVideoSlug = keyof typeof LOOP_VIDEO_VERSIONS;

const LABELS: Record<LoopVideoSlug, string> = {
  "custom-roles":
    "Animated walkthrough of creating a DigitalOcean custom role: naming it, selecting Projects create and update permissions while the summary updates, then clicking Continue",
  "predefined-roles":
    "Animated walkthrough of changing a DigitalOcean team member's role: opening the row menu, choosing Change role, selecting Modifier, and the members table updating",
  "ddos-protection":
    "Animated walkthrough of DigitalOcean DDoS Protection: the plan and overview dashboard, a DDoS webhook alert arriving in an urgent Slack channel, then the DDoS log gaining a new Back online row and a Back online banner",
  kafka:
    "Animated walkthrough of creating a DigitalOcean Kafka cluster: a closer view of the create form, the provisioning bar filling, the Overview tab's create-topic step, then the Topics and Users table",
  "enhanced-checkout":
    "Animated walkthrough of the STORIS checkout redesign: retailer checkout settings fill the frame and slide into a zoomed shopper checkout, where shipping, payment, and place order advance on desktop and a floating phone",
};

/** Remotion-rendered card loop (source in /video), served from public/case-studies/<slug>/. */
export function LoopVideoCardVisual({ slug, className = "" }: { slug: LoopVideoSlug; className?: string }) {
  const dir = `${base}case-studies/${slug}/${slug}`;
  const v = `?v=${LOOP_VIDEO_VERSIONS[slug]}`;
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
        poster={`${dir}-poster.jpg${v}`}
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="auto"
        aria-label={LABELS[slug]}
      >
        <source src={`${dir}-loop.mp4${v}`} type='video/mp4; codecs="avc1.640020"' />
        <source src={`${dir}-loop.webm${v}`} type='video/webm; codecs="vp9"' />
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
