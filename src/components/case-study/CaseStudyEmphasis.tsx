import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import {
  CaseStudyEmphasisVariant,
  emphasisFadeUp,
} from "./emphasisShared";
import {
  EmphasisCatPillar,
  EmphasisChesterPopNote,
  EmphasisComicBubble,
  EmphasisSkewPlacard,
  EmphasisStickyNote,
} from "./CaseStudyEmphasisVariants";

export type { CaseStudyEmphasisVariant } from "./emphasisShared";

export type CaseStudyEmphasisProps = {
  variant?: CaseStudyEmphasisVariant;
  eyebrow: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Dev/preview only — shown above the block when comparing variants */
  previewLabel?: string;
};

function EmphasisVariantSwitch({
  variant,
  eyebrow,
  children,
}: {
  variant: CaseStudyEmphasisVariant;
  eyebrow: string;
  children: React.ReactNode;
}) {
  switch (variant) {
    case "chester-pop-note":
      return <EmphasisChesterPopNote eyebrow={eyebrow}>{children}</EmphasisChesterPopNote>;
    case "comic-bubble":
      return <EmphasisComicBubble eyebrow={eyebrow}>{children}</EmphasisComicBubble>;
    case "cat-pillar":
      return <EmphasisCatPillar eyebrow={eyebrow}>{children}</EmphasisCatPillar>;
    case "skew-placard":
      return <EmphasisSkewPlacard eyebrow={eyebrow}>{children}</EmphasisSkewPlacard>;
    case "sticky-note":
      return <EmphasisStickyNote eyebrow={eyebrow}>{children}</EmphasisStickyNote>;
  }
}

export function CaseStudyEmphasis({
  variant = "chester-pop-note",
  eyebrow,
  children,
  className,
  id,
  previewLabel,
}: CaseStudyEmphasisProps) {
  return (
    <motion.aside
      {...emphasisFadeUp}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      id={id}
      className={cn(
        "case-study-emphasis",
        `case-study-emphasis--${variant}`,
        "relative w-full min-w-0",
        className,
      )}
      aria-label={eyebrow}
      data-emphasis-variant={variant}
    >
      {previewLabel ? (
        <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-widest text-slate-500">
          {previewLabel}
        </p>
      ) : null}
      <EmphasisVariantSwitch variant={variant} eyebrow={eyebrow}>
        {children}
      </EmphasisVariantSwitch>
    </motion.aside>
  );
}