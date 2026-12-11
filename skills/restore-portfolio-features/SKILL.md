---
name: restore-portfolio-features
description: Restore the saved portfolio hero (without the 3D die), case-study loop videos, case-study cards, and video pause/play onto a production checkout. Use when reverting ajzichella.com or this repo to production, or when asked to bring back the hero copy, card videos, or the pause control without the homepage die.
---

# Restore saved hero, videos, and cards

The live site can go back to production. This skill puts back only the work that should survive that revert.

The complete tree, including the 3D die, is the tip of `cursor/saved-hero-videos-daf0`. Do not merge that branch. Check out the paths below, then strip the die.

## Keep

- Hero copy and motion, without the d8: statement, “simple” letter drop, name gradient, Figtree / Rethink Sans.
- Case-study card loops and the posters they use.
- The card layout that plays a loop in the right column.
- Pause and play on those loops. The control is the corner button in `LoopVideoCardVisual`.

## Leave out

These are the homepage die. Do not check them out and do not reintroduce them.

- `src/components/HeroD8ExperienceCard.tsx`
- `src/components/HeroPortraitCards.tsx`
- `public/major-dice/hero-d8-chip.html`
- `public/major-dice/includes/hero-d8-init.js`
- The `#hero-d8-boot` iframe in `index.html`

## Restore onto production

From a checkout of production (`main`):

```bash
git fetch origin cursor/saved-hero-videos-daf0
git checkout origin/cursor/saved-hero-videos-daf0 -- \
  video \
  public/case-studies \
  src/components/case-study-visuals \
  src/components/CaseStudyCard.tsx \
  src/data/caseStudies.ts \
  src/components/HeroStatement.tsx \
  src/components/HeroMatrixPill.tsx \
  src/components/GradientText.jsx \
  src/components/GradientText.css \
  src/components/GradientH2.tsx \
  src/lib/brandGradient.ts \
  src/lib/portfolioTooltip.ts \
  src/pages/Home.tsx \
  src/styles.css \
  tailwind.config.js \
  skills/restore-portfolio-features/SKILL.md
```

Detail-page copy edits for the five case studies are also on that branch (`src/pages/CaseStudy*.tsx`). Check those out only when the detail pages should come back too.

## Strip the die after checkout

`Home.tsx` still imports the die chip. Remove the `HeroPortraitCards` import and the `<HeroPortraitCards />` element so the portrait is only the photo.

`styles.css` still has the die chip. Delete the block from `.hero-portrait-card` through `.hero-portrait-card__die-fallback`. Leave `.hero-accent` and the rules under it.

`HeroStatement.tsx` waits on a `hero-d8-started` event, then continues on its own after 900ms. That timeout is enough. Do not add the die iframe back to satisfy it.

Do not copy `index.html` from the saved branch. Production’s `index.html` has no die iframe.

## Check

- Homepage hero shows the new statement and no glass “years of product design experience” chip.
- No request to `/major-dice/hero-d8-chip.html`.
- Case-study cards show the loop, and the corner button pauses and plays it.
- Videos stay paused until the card is on screen.
