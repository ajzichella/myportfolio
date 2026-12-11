import { interpolate } from "remotion";
import { ease, makePath } from "../shared/keyframes";

export const FPS = 30;
export const VIEWPORT = { width: 1280, height: 820 };

const fit = (w: number) => ({ w, h: (w * VIEWPORT.height) / VIEWPORT.width });

/** Retailer checkout settings. Crop the gray frame so the settings card fills the view. */
const B2B_PAGE = { width: 1983, height: 1237 };
const B2B = { x: 40, ...fit(1900) };
const B2B_CAM = { ...B2B, y: (B2B_PAGE.height - B2B.h) / 2 };

/** Payment and place order share a framing that keeps the header and the step button. */
const DESKTOP = { x: 24, y: 0, ...fit(1872) };

/** Shipping is shorter, so it uses a tighter frame and the footer sits at the bottom. */
const SHIP = { x: 117, y: 0, ...fit(1686) };

/** Phone screens fill the frame width, then the camera scrolls the column. */
const MOBILE = { x: 0, ...fit(414) };

const SAVE = { x: 1718, y: 118 };
const SHIP_BTN = { x: 604, y: 748 };
const PAY_BTN = { x: 604, y: 1059 };
const PLACE_BTN = { x: 604, y: 1132 };
const MSHIP_BTN = { x: 207, y: 756 };
const MPLACE_BTN = { x: 206, y: 1118 };

export const F = {
  moveSave: 16,
  clickSave: 46,
  toShip: 68,
  moveShip: 86,
  clickShip: 116,
  toPay: 138,
  movePay: 156,
  clickPay: 186,
  toPlace: 208,
  movePlace: 226,
  clickPlace: 256,
  toMobile: 278,
  panMobile: 292,
  panMobileEnd: 346,
  clickMobile: 364,
  toMPlace: 386,
  panMPlace: 398,
  panMPlaceEnd: 442,
  clickMPlace: 460,
  fadeOutStart: 482,
} as const;

export const DURATION = 514;

const MSHIP_END = 782 + 18 - MOBILE.h;
const MPLACE_START = 760;
const MPLACE_END = 1218 - MOBILE.h - 8;

export type ScreenId = "b2b" | "ship" | "pay" | "place" | "mship" | "mplace";

export const PAGES: Record<ScreenId, { src: string; width: number; height: number }> = {
  b2b: { src: "checkout-b2b@2x.png", width: B2B_PAGE.width, height: B2B_PAGE.height },
  ship: { src: "checkout-ship@2x.png", width: 1920, height: 1080 },
  pay: { src: "checkout-pay@2x.png", width: 1920, height: 1245 },
  place: { src: "checkout-place@2x.png", width: 1920, height: 1362 },
  mship: { src: "checkout-mship@2x.png", width: 414, height: 1032 },
  mplace: { src: "checkout-mplace@2x.png", width: 414, height: 1218 },
};

export function screenAt(frame: number): ScreenId {
  if (frame < F.toShip) return "b2b";
  if (frame < F.toPay) return "ship";
  if (frame < F.toPlace) return "pay";
  if (frame < F.toMobile) return "place";
  if (frame < F.toMPlace) return "mship";
  return "mplace";
}

function slide(frame: number, from: number, to: number, a: number, b: number) {
  return interpolate(frame, [from, to], [a, b], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export type Camera = { x: number; y: number; w: number; h: number };

export function cameraAt(frame: number): Camera {
  const id = screenAt(frame);
  if (id === "b2b") return B2B_CAM;
  if (id === "ship") return SHIP;
  if (id === "mship") return { ...MOBILE, y: slide(frame, F.panMobile, F.panMobileEnd, 0, MSHIP_END) };
  if (id === "mplace") return { ...MOBILE, y: slide(frame, F.panMPlace, F.panMPlaceEnd, MPLACE_START, MPLACE_END) };
  return DESKTOP;
}

export function toScreen(pageX: number, pageY: number, cam: Camera) {
  return {
    x: ((pageX - cam.x) / cam.w) * VIEWPORT.width,
    y: ((pageY - cam.y) / cam.h) * VIEWPORT.height,
  };
}

const cursorPath = makePath([
  { f: 0, x: 980, y: 420 },
  { f: F.moveSave, x: 1100, y: 280 },
  { f: F.clickSave - 8, x: SAVE.x, y: SAVE.y },
  { f: F.toShip, x: SAVE.x, y: SAVE.y },
  { f: F.toShip + 6, x: 520, y: 360 },
  { f: F.moveShip, x: 520, y: 560 },
  { f: F.clickShip - 8, x: SHIP_BTN.x, y: SHIP_BTN.y },
  { f: F.toPay, x: SHIP_BTN.x, y: SHIP_BTN.y },
  { f: F.toPay + 6, x: 560, y: 700 },
  { f: F.clickPay - 8, x: PAY_BTN.x, y: PAY_BTN.y },
  { f: F.toPlace, x: PAY_BTN.x, y: PAY_BTN.y },
  { f: F.toPlace + 6, x: 560, y: 860 },
  { f: F.clickPlace - 8, x: PLACE_BTN.x, y: PLACE_BTN.y },
  { f: F.toMobile, x: PLACE_BTN.x, y: PLACE_BTN.y },
  { f: F.toMobile + 6, x: 180, y: 160 },
  { f: F.panMobileEnd, x: MSHIP_BTN.x, y: MSHIP_BTN.y },
  { f: F.toMPlace, x: MSHIP_BTN.x, y: MSHIP_BTN.y },
  { f: F.toMPlace + 6, x: 200, y: 900 },
  { f: F.panMPlaceEnd, x: MPLACE_BTN.x, y: MPLACE_BTN.y },
  { f: DURATION, x: MPLACE_BTN.x, y: MPLACE_BTN.y },
]);

export function cursorAt(frame: number) {
  const p = cursorPath(frame);
  return toScreen(p.x, p.y, cameraAt(frame));
}

export const CLICKS = [F.clickSave, F.clickShip, F.clickPay, F.clickPlace, F.clickMobile, F.clickMPlace] as const;
