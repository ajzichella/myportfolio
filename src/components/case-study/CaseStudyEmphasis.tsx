import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { emphasisFadeUp } from "./emphasisShared";
import {
  CaseStudyChesterDialog,
  type CaseStudyChesterDialogProps,
} from "./CaseStudyChesterDialog";

export {
  CaseStudyChesterDialog,
  type CaseStudyChesterDialogProps,
} from "./CaseStudyChesterDialog";

export type CaseStudyEmphasisProps = CaseStudyChesterDialogProps & {
  className?: string;
  id?: string;
};

/** Scroll-in wrapper around {@link CaseStudyChesterDialog} for case study pages. */
export function CaseStudyEmphasis({
  eyebrow,
  children,
  className,
  id,
}: CaseStudyEmphasisProps) {
  return (
    <motion.aside
      {...emphasisFadeUp}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      id={id}
      className={cn("case-study-emphasis relative w-full min-w-0", className)}
      aria-label={eyebrow}
    >
      <CaseStudyChesterDialog eyebrow={eyebrow}>{children}</CaseStudyChesterDialog>
    </motion.aside>
  );
}