import { HeroCyberCard } from "./HeroCyberCard";
import { HeroD8ExperienceCard } from "./HeroD8ExperienceCard";

export function HeroPortraitCards() {
  return (
    <>
      <HeroD8ExperienceCard className="absolute bottom-[3%] left-0 z-20 w-max max-w-[calc(100%-0.25rem)]" />
      <HeroCyberCard className="absolute right-0 top-[4%] z-20 w-max max-w-[calc(100%-0.25rem)] translate-x-[6%]" />
    </>
  );
}