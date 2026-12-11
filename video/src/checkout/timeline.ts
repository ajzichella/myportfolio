import { interpolate, spring } from "remotion";
import { ease, makePath } from "../shared/keyframes";

export const FPS = 30;
export const VIEWPORT = { width: 1280, height: 820 };

const fit = (w: number) => ({ w, h: (w * VIEWPORT.height) / VIEWPORT.width });

/**
 * Checkout settings, framed so the sidebar and Save Changes both survive the
 * card's side crop and the screen still fills the width.
 */
export const B2B_CAM = { x: 46, y: 32, ...fit(1788) };

/** One framing for every shopper step, so the phone stays parked over the summary. */
export const DESKTOP_CAM = { x: 28, y: 0, ...fit(1864) };

export const PHONE = {
  x: 852,
  y: 96,
  w: 304,
  h: 608,
  pad: 12,
  radius: 44,
  screenRadius: 32,
} as const;

const PHONE_INNER_W = PHONE.w - PHONE.pad * 2;
const PHONE_INNER_H = PHONE.h - PHONE.pad * 2;
/** How many page pixels fit in the phone screen. */
export const PHONE_VISIBLE = (PHONE_INNER_H * 414) / PHONE_INNER_W;

const SAVE = { x: 1718, y: 118 };
const SHIP_BTN = { x: 604, y: 748 };
const PAY_BTN = { x: 604, y: 1059 };
const PLACE_BTN = { x: 604, y: 1132 };

export const PHONE_BUTTONS = {
  mship: { x: 207, y: 756 },
  mpay: { x: 207, y: 1127 },
  mplace: { x: 206, y: 1118 },
} as const;

export const F = {
  clickSave: 54,
  trans: 78,
  shopIn: 118,
  clickShip: 168,
  toPay: 196,
  payIn: 214,
  clickPay: 256,
  toPlace: 284,
  placeIn: 302,
  clickPlace: 346,
  fadeOutStart: 374,
} as const;

export const DURATION = 406;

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
  mship: { from: F.shopIn, to: F.clickShip - 16, a: 0, b: 148 },
  mpay: { from: F.toPay, to: F.clickPay - 16, a: 40, b: 450 },
  mplace: { from: F.toPlace, to: F.clickPlace - 16, a: 0, b: 318 },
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

/** 1 while settings fill the frame, easing to 0 as the shopper view arrives. */
export function b2bOpacity(frame: number) {
  return 1 - slide(frame, F.trans, F.shopIn, 0, 1);
}

export function b2bZoom(frame: number) {
  return slide(frame, F.trans, F.shopIn, 1.06, 1.1);
}

export function desktopOpacity(frame: number) {
  return slide(frame, F.trans, F.shopIn, 0, 1);
}

export function desktopZoom(frame: number) {
  return slide(frame, F.trans, F.shopIn, 1.04, 1);
}

export function phoneEnter(frame: number) {
  const t = spring({
    frame: frame - F.trans,
    fps: FPS,
    config: { damping: 15, stiffness: 128, mass: 0.75 },
  });
  return {
    opacity: Math.min(1, t * 1.35),
    scale: 0.8 + t * 0.2,
    y: (1 - t) * 54,
    rot: -13 + t * 7,
  };
}

export type StepBlend = { current: DesktopId; next: DesktopId | null; nextOpacity: number };

/** Shopper steps crossfade. The phone uses the matching mobile screen. */
export function stepBlend(frame: number): StepBlend {
  if (frame < F.toPay) return { current: "ship", next: null, nextOpacity: 0 };
  if (frame < F.payIn) {
    return { current: "ship", next: "pay", nextOpacity: slide(frame, F.toPay, F.payIn, 0, 1) };
  }
  if (frame < F.toPlace) return { current: "pay", next: null, nextOpacity: 0 };
  if (frame < F.placeIn) {
    return { current: "pay", next: "place", nextOpacity: slide(frame, F.toPlace, F.placeIn, 0, 1) };
  }
  return { current: "place", next: null, nextOpacity: 0 };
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

const cursorPath = makePath([
  { f: 0, x: 980, y: 460 },
  { f: 18, x: 1280, y: 240 },
  { f: F.clickSave - 10, x: SAVE.x, y: SAVE.y },
  { f: F.trans, x: SAVE.x, y: SAVE.y },
  { f: F.shopIn, x: 520, y: 430 },
  { f: F.clickShip - 12, x: SHIP_BTN.x, y: SHIP_BTN.y },
  { f: F.toPay, x: SHIP_BTN.x, y: SHIP_BTN.y },
  { f: F.payIn, x: PAY_BTN.x, y: PAY_BTN.y },
  { f: F.clickPay, x: PAY_BTN.x, y: PAY_BTN.y },
  { f: F.toPlace, x: PAY_BTN.x, y: PAY_BTN.y },
  { f: F.placeIn, x: PLACE_BTN.x, y: PLACE_BTN.y },
  { f: DURATION, x: PLACE_BTN.x, y: PLACE_BTN.y },
]);

export function cursorAt(frame: number) {
  const p = cursorPath(frame);
  const cam = frame < F.trans + 8 ? B2B_CAM : DESKTOP_CAM;
  return toScreen(p.x, p.y, cam);
}

export function cursorOpacity(frame: number) {
  const out = 1 - slide(frame, F.trans - 4, F.trans + 8, 0, 1);
  const inn = slide(frame, F.shopIn - 6, F.shopIn + 8, 0, 1);
  return frame < F.shopIn ? out : inn;
}

export const DESKTOP_CLICKS = [F.clickSave, F.clickShip, F.clickPay, F.clickPlace] as const;
export const PHONE_CLICKS = [F.clickShip, F.clickPay, F.clickPlace] as const;
