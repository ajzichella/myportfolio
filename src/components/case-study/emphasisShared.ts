import type { ReactNode } from "react";

export const EMPHASIS_CAT_SRC = `${import.meta.env.BASE_URL}ddos-orange-cat-trot.gif`;
export const CHESTER_POP_SRC = `${import.meta.env.BASE_URL}chester-pop.gif`;
export const CHESTER_POP_STILL_SRC = `${import.meta.env.BASE_URL}chester-pop-still.png`;

export const emphasisFadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.28 },
} as const;

export type CaseStudyEmphasisVariant =
  | "chester-pop-note"
  | "comic-bubble"
  | "cat-pillar"
  | "skew-placard"
  | "sticky-note";

export type EmphasisVariantBodyProps = {
  eyebrow: string;
  children: ReactNode;
};