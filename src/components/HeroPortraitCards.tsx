import { Shield } from "lucide-react";
import { HeroD8ExperienceCard } from "./HeroD8ExperienceCard";

export function HeroPortraitCards() {
  return (
    <>
      <HeroD8ExperienceCard className="absolute bottom-[3%] left-0 z-20 max-w-[10.75rem] sm:max-w-[11.25rem]" />
      <div
        className="hero-portrait-card absolute bottom-[3%] right-0 z-20 flex max-w-[10.75rem] items-center gap-2 sm:max-w-[11.5rem]"
        role="note"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 ring-1 ring-emerald-500/20">
          <Shield
            className="h-4 w-4 text-emerald-400/85"
            strokeWidth={2.25}
            aria-hidden
          />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[11px] font-semibold text-slate-200">
            Specialization in cybersecurity
          </span>
          <span className="mt-0.5 block text-[10px] text-slate-500">
            IAM &amp; cloud protection
          </span>
        </span>
      </div>
    </>
  );
}