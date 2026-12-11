import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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

type CheckoutChapter = "B2B" | "B2C";

/** Glass chip in the same family as the case-study tags, with the site's cyan edge. */
function CheckoutChapterLabel({
  chapter,
  direction,
  pulse,
  reduceMotion,
}: {
  chapter: CheckoutChapter;
  direction: number;
  pulse: number;
  reduceMotion: boolean;
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute left-2.5 top-2.5 z-10 lg:left-3 lg:top-3">
      {pulse > 0 && !reduceMotion && (
        <motion.span
          key={pulse}
          className="absolute -inset-1 rounded-lg bg-[#00aeef]/55 blur-md"
          initial={{ opacity: 0.75, scale: 0.86 }}
          animate={{ opacity: 0, scale: 1.18 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        />
      )}
      <div className="relative flex items-center gap-1.5 overflow-hidden rounded-md border border-[#00aeef]/40 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-[#a3e8f7] shadow-[0_8px_20px_rgba(2,6,23,0.35),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ee8ff] shadow-[0_0_8px_#00aeef]" />
        <span className="grid overflow-hidden [grid-template-areas:'label']">
          {reduceMotion ? (
            <span className="[grid-area:label]">{chapter}</span>
          ) : (
            <AnimatePresence initial={false}>
              <motion.span
                key={chapter}
                className="[grid-area:label] block whitespace-nowrap"
                initial={{ y: direction > 0 ? "110%" : "-110%", opacity: 0, filter: "blur(3px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: direction > 0 ? "-110%" : "110%", opacity: 0, filter: "blur(3px)" }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                {chapter}
              </motion.span>
            </AnimatePresence>
          )}
        </span>
      </div>
    </div>
  );
}

/** Remotion-rendered card loop (source in /video), served from public/case-studies/<slug>/. */
export function LoopVideoCardVisual({ slug, className = "" }: { slug: LoopVideoSlug; className?: string }) {
  const dir = `${base}case-studies/${slug}/${slug}`;
  const v = `?v=${LOOP_VIDEO_VERSIONS[slug]}`;
  const reduceMotion = useReducedMotion() ?? false;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [userPlaying, setUserPlaying] = useState(false);
  const [chapter, setChapter] = useState<CheckoutChapter>("B2B");
  const [pulse, setPulse] = useState(0);
  const chapterRef = useRef<CheckoutChapter>("B2B");
  const directionRef = useRef(1);
  const shouldPlay = !reduceMotion || userPlaying;
  const showChapter = slug === "enhanced-checkout";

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

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showChapter) return;
    // Lands with the slide in video/src/checkout/timeline.ts (frame 66 at 30fps).
    const b2cAt = 2.2;
    const sync = () => {
      const next: CheckoutChapter = video.currentTime >= b2cAt ? "B2C" : "B2B";
      if (chapterRef.current === next) return;
      directionRef.current = next === "B2C" ? 1 : -1;
      chapterRef.current = next;
      setChapter(next);
      setPulse((count) => count + 1);
    };
    sync();
    video.addEventListener("timeupdate", sync);
    video.addEventListener("seeked", sync);
    return () => {
      video.removeEventListener("timeupdate", sync);
      video.removeEventListener("seeked", sync);
    };
  }, [showChapter]);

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
      {showChapter && (
        <CheckoutChapterLabel
          chapter={chapter}
          direction={directionRef.current}
          pulse={pulse}
          reduceMotion={reduceMotion}
        />
      )}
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
