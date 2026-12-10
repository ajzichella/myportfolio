import { HeroD8ExperienceCard } from "./HeroD8ExperienceCard";

export function HeroPortraitCards() {
  return (
    <>
      <HeroD8ExperienceCard className="absolute bottom-[3%] left-0 z-20 w-max max-w-[calc(100%-0.25rem)]" />
      <div
        className="hero-portrait-card hero-portrait-card--cyber absolute right-0 top-[4%] z-20 w-max max-w-[calc(100%-0.25rem)] translate-x-[6%]"
        role="note"
      >
        <span className="hero-portrait-card__cyber-lines block text-[11px] font-semibold leading-snug text-slate-200">
          <span className="block">Specialization in</span>
          <span className="mt-px block">cybersecurity</span>
        </span>
      </div>
    </>
  );
}