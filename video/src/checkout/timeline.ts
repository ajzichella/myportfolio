import { interpolate, spring } from "remotion";
import { ease, makePath } from "../shared/keyframes";

export const FPS = 30;
export const VIEWPORT = { width: 1280, height: 820 };

const fit = (w: number, x: number, y: number) => ({
  x,
  y,
  w,
  h: (w * VIEWPORT.height) / VIEWPORT.width,
});

/** Checkout settings. The component scales this so the admin UI fills the frame. */
export const B2B = fit(1788, 46, 32);

const SHIP_WIDE = fit(1420, 64, 8);
const SHIP_TIGHT = fit(1040, 186, 124);
const PAY_CAM = fit(1040, 186, 456);
const PLACE_CAM = fit(1040, 186, 508);

export const PHONE = {
  x: 868,
  y: 78,
  w: 292,
  h: 584,
  pad: 11,
  radius: 42,
  screenRadius: 30,
} as const;

const SHIP_BTN = { x: 604, y: 748 };
const PAY_BTN = { x: 604, y: 1059 };
const PLACE_BTN = { x: 604, y: 1132 };

export const PHONE_BUTTONS = {
  mship: { x: 207, y: 756 },
  mpay: { x: 207, y: 1127 },
  mplace: { x: 206, y: 1118 },
} as const;

export const F = {
  slide: 36,
  slideEnd: 72,
  zoomEnd: 108,
  clickShip: 158,
  pushPay: 180,
  payIn: 208,
  clickPay: 268,
  pushPlace: 290,
  placeIn: 318,
  clickPlace: 372,
  fadeOutStart: 400,
} as const;

export const DURATION = 432;

export type DesktopId = "ship" | "pay" | "place";
export type PhoneId = "mship" | "mpay" | "mplace";

export const PAGES = {
  b2b: { src: "checkout-b2b@2x.png", width: 1983, height: 1237 },
  ship: { src: "checkout-ship@2x.png", width: 1920, height: 1080 },
  pay: { src: "checkout-pay@2x.png", width: 1920, height: 1245 },
  place: { src: "checkout-place@2x.png", width: 1920, height: 1362 },
  mship: { src: "checkout-mship@2x.png", width: 414, height: 1032 },
  mpay: { src: "checkout-mpay@2x.png", width: 414, height: 1334 },
  mplace: { src: "checkout-mplace@2x.png", width: 414, height: 1218 },
} as const;

const PHONE_SCROLL: Record<PhoneId, { from: number; to: number; a: number; b: number }> = {
  mship: { from: F.slideEnd, to: F.clickShip - 14, a: 0, b: 156 },
  mpay: { from: F.payIn, to: F.clickPay - 14, a: 70, b: 448 },
  mplace: { from: F.placeIn, to: F.clickPlace - 14, a: 24, b: 312 },
};

function slide(frame: number, from: number, to: number, a: number, b: number) {
  return interpolate(frame, [from, to], [a, b], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export type Camera = { x: number; y: number; w: number; h: number };

export function toScreen(pageX: number, pageY: number, cam: Camera) {
  return {
    x: ((pageX - cam.x) / cam.w) * VIEWPORT.width,
    y: ((pageY - cam.y) / cam.h) * VIEWPORT.height,
  };
}

/** Settings slide off to the left as the shopper checkout slides in from the right. */
export function panels(frame: number) {
  const t = slide(frame, F.slide, F.slideEnd, 0, 1);
  return {
    b2bX: -t * (VIEWPORT.width + 40),
    shopX: (1 - t) * (VIEWPORT.width + 40),
  };
}

function lerpCam(a: Camera, b: Camera, t: number): Camera {
  const w = a.w + (b.w - a.w) * t;
  return {
    w,
    h: (w * VIEWPORT.height) / VIEWPORT.width,
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

export function cameraFor(id: DesktopId, frame: number): Camera {
  if (id === "pay") return PAY_CAM;
  if (id === "place") return PLACE_CAM;
  return lerpCam(SHIP_WIDE, SHIP_TIGHT, slide(frame, F.slideEnd, F.zoomEnd, 0, 1));
}

export type StepMotion = { base: DesktopId; incoming: DesktopId | null; t: number };

/** Each checkout step pushes the previous one up, the way the page advances. */
export function stepMotion(frame: number): StepMotion {
  if (frame < F.pushPay) return { base: "ship", incoming: null, t: 0 };
  if (frame < F.payIn) return { base: "ship", incoming: "pay", t: slide(frame, F.pushPay, F.payIn, 0, 1) };
  if (frame < F.pushPlace) return { base: "pay", incoming: null, t: 0 };
  if (frame < F.placeIn) return { base: "pay", incoming: "place", t: slide(frame, F.pushPlace, F.placeIn, 0, 1) };
  return { base: "place", incoming: null, t: 0 };
}

export const PHONE_FOR: Record<DesktopId, PhoneId> = {
  ship: "mship",
  pay: "mpay",
  place: "mplace",
};

export function phoneScroll(frame: number, id: PhoneId) {
  const s = PHONE_SCROLL[id];
  return slide(frame, s.from, s.to, s.a, s.b);
}

export function phoneEnter(frame: number) {
  const t = spring({
    frame: frame - F.slide - 8,
    fps: FPS,
    config: { damping: 16, stiffness: 120, mass: 0.8 },
  });
  return {
    opacity: Math.min(1, Math.max(0, t) * 1.4),
    scale: 0.84 + Math.max(0, t) * 0.16,
    y: (1 - Math.max(0, t)) * 70,
    rot: -11 + Math.max(0, t) * 5,
  };
}

const cursorPath = makePath([
  { f: F.zoomEnd, x: 470, y: 390 },
  { f: F.zoomEnd + 18, x: 500, y: 650 },
  { f: F.clickShip - 10, x: SHIP_BTN.x, y: SHIP_BTN.y },
  { f: F.pushPay, x: SHIP_BTN.x, y: SHIP_BTN.y },
  { f: F.payIn, x: 520, y: 900 },
  { f: F.payIn + 16, x: 640, y: 970 },
  { f: F.clickPay - 10, x: PAY_BTN.x, y: PAY_BTN.y },
  { f: F.pushPlace, x: PAY_BTN.x, y: PAY_BTN.y },
  { f: F.placeIn, x: 560, y: 1020 },
  { f: F.clickPlace - 10, x: PLACE_BTN.x, y: PLACE_BTN.y },
  { f: DURATION, x: PLACE_BTN.x, y: PLACE_BTN.y },
]);

function shownStep(frame: number): DesktopId {
  const motion = stepMotion(frame);
  if (motion.incoming && motion.t > 0.55) return motion.incoming;
  return motion.base;
}

export function cursorAt(frame: number) {
  const p = cursorPath(frame);
  return toScreen(p.x, p.y, cameraFor(shownStep(frame), frame));
}

export function cursorOpacity(frame: number) {
  const windows: ReadonlyArray<readonly [number, number]> = [
    [F.zoomEnd, F.pushPay],
    [F.payIn, F.pushPlace],
    [F.placeIn, F.fadeOutStart],
  ];
  return Math.max(
    0,
    ...windows.map(([start, end]) => {
      const fadeIn = slide(frame, start, start + 8, 0, 1);
      const fadeOut = 1 - slide(frame, end - 6, end, 0, 1);
      return Math.min(fadeIn, fadeOut);
    }),
  );
}

export const DESKTOP_CLICKS = [F.clickShip, F.clickPay, F.clickPlace] as const;
export const PHONE_CLICKS = DESKTOP_CLICKS;
