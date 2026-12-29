import type { ReactNode } from "react";

export const EMPHASIS_CAT_SRC = `${import.meta.env.BASE_URL}ddos-orange-cat-trot.gif`;

export const emphasisFadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.28 },
} as const;

export type CaseStudyEmphasisVariant =
  | "comic-bubble"
  | "cat-pillar"
  | "skew-placard"
  | "sticky-note";

export const CASE_STUDY_EMPHASIS_VARIANTS: readonly {
  id: CaseStudyEmphasisVariant;
  label: string;
  withCat: boolean;
}[] = [
  { id: "comic-bubble", label: "Comic bubble", withCat: true },
  { id: "cat-pillar", label: "Cat pillar", withCat: true },
  { id: "skew-placard", label: "Skew placard", withCat: false },
  { id: "sticky-note", label: "Sticky note", withCat: false },
] as const;

export type EmphasisVariantBodyProps = {
  eyebrow: string;
  children: ReactNode;
};