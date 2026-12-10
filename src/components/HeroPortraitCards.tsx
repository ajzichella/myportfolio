import { Shield } from "lucide-react";
import { HeroD8ExperienceCard } from "./HeroD8ExperienceCard";

export function HeroPortraitCards() {
  return (
  <>
      <HeroD8ExperienceCard className="absolute left-0 top-[6%] z-20 max-w-[min(100%,17.5rem)] -translate-x-[4%] sm:max-w-[19rem] sm:-translate-x-[8%] lg:-translate-x-[12%]" />
      <div
        className="hero-portrait-card absolute bottom-[10%] right-0 z-20 flex max-w-[min(100%,17.5rem)] translate-x-[2%] items-center gap-3 sm:max-w-[18rem] sm:translate-x-[6%] lg:translate-x-[10%]"
        role="note"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d1fae5] shadow-inner ring-1 ring-emerald-500/25">
          <Shield
            className="h-6 w-6 text-emerald-600"
            strokeWidth={2.25}
            aria-hidden
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold leading-snug text-slate-900">
            Specialization in cybersecurity
          </span>
          <span className="mt-0.5 block text-xs font-medium text-slate-500">
            IAM, cloud protection &amp; secure workflows
          </span>
        </span>
      </div>
    </>
  );
}