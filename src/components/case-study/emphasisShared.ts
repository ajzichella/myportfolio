export const CHESTER_POP_SRC = `${import.meta.env.BASE_URL}chester-pop.gif`;
export const CHESTER_POP_STILL_SRC = `${import.meta.env.BASE_URL}chester-pop-still.png`;

export const emphasisFadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.28 },
} as const;