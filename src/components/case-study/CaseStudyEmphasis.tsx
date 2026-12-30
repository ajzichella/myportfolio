import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { calloutFadeUp } from "./calloutShared";
import { CaseStudyCallout, type CaseStudyCalloutProps } from "./CaseStudyCallout";

export { CaseStudyCallout, type CaseStudyCalloutProps } from "./CaseStudyCallout";

export type CaseStudyEmphasisProps = CaseStudyCalloutProps & {
  className?: string;
  id?: string;
};

/** Scroll-in wrapper around {@link CaseStudyCallout} for case study pages. */
export function CaseStudyEmphasis({
  eyebrow,
  children,
  className,
  id,
}: CaseStudyEmphasisProps) {
  return (
    <motion.aside
      {...calloutFadeUp}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      id={id}
      className={cn("case-study-emphasis relative w-full min-w-0", className)}
      aria-label={eyebrow}
    >
      <CaseStudyCallout eyebrow={eyebrow}>{children}</CaseStudyCallout>
    </motion.aside>
  );
}