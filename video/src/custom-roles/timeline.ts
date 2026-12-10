import { Easing, interpolate } from "remotion";

export const FPS = 30;
export const DURATION = 480;
export const VIEWPORT = { width: 1200, height: 960 } as const;
export const PAGE = { width: 1440, height: 880 } as const;

/** Figma IAM / RBAC tokens (DigitalOcean cloud UI). */
export const DO = {
  ink: "#031B4E",
  greyDark: "#5B6987",
  grey: "#8390AF",
  greyLight: "#E5E8ED",
  greyLightest: "#F3F5F9",
  blue: "#0061EB",
  blueTint: "#F3F8FF",
  green: "#15CD72",
  nav: "#0B1A3D",
  white: "#FFFFFF",
} as const;

export const F = {
  clickCreate: 92,
  clickUpdate: 136,
  clickContinue: 214,
  modalIn: 222,
  hoverRequiredBy: 268,
  clickAdd: 318,
  modalOut: 326,
  stepAdvance: 412,
  fadeOutStart: 462,
} as const;

/** Page-space targets for the cursor (centres). */
export const TARGET = {
  createBox: { x: 304, y: 504 },
  updateBox: { x: 304, y: 600 },
  continueBtn: { x: 1090, y: 640 },
  requiredBy: { x: 588, y: 466 },
  addBtn: { x: 856, y: 646 },
} as const;

type CameraKey = { f: number; x: number; y: number; s: number };

const WIDE = { x: 720, y: 440, s: 0.8 };
const SUMMARY = { x: 990, y: 430, s: 1.3 };

const CAMERA: CameraKey[] = [
  { f: 0, ...WIDE },
  { f: 36, ...WIDE },
  { f: 76, x: 520, y: 556, s: 1.6 },
  { f: 150, x: 520, y: 556, s: 1.6 },
  { f: 188, ...SUMMARY },
  { f: 216, ...SUMMARY },
  { f: 250, x: 720, y: 480, s: 1.32 },
  { f: 328, x: 720, y: 480, s: 1.32 },
  { f: 354, ...SUMMARY },
  { f: 384, ...SUMMARY },
  { f: 410, ...WIDE },
  { f: DURATION, ...WIDE },
];

type CursorKey = { f: number; x: number; y: number };

const CURSOR: CursorKey[] = [
  { f: 0, x: 1500, y: 900 },
  { f: 44, x: 1500, y: 900 },
  { f: 86, x: TARGET.createBox.x, y: TARGET.createBox.y },
  { f: 104, x: TARGET.createBox.x, y: TARGET.createBox.y },
  { f: 130, x: TARGET.updateBox.x, y: TARGET.updateBox.y },
  { f: 150, x: TARGET.updateBox.x, y: TARGET.updateBox.y },
  { f: 206, x: TARGET.continueBtn.x, y: TARGET.continueBtn.y },
  { f: 228, x: TARGET.continueBtn.x, y: TARGET.continueBtn.y },
  { f: 262, x: TARGET.requiredBy.x, y: TARGET.requiredBy.y },
  { f: 284, x: TARGET.requiredBy.x, y: TARGET.requiredBy.y },
  { f: 312, x: TARGET.addBtn.x, y: TARGET.addBtn.y },
  { f: 336, x: TARGET.addBtn.x, y: TARGET.addBtn.y },
  { f: 380, x: 1240, y: 820 },
  { f: 420, x: 1560, y: 960 },
  { f: DURATION, x: 1560, y: 960 },
];

export const CLICKS = [F.clickCreate, F.clickUpdate, F.clickContinue, F.clickAdd];

const ease = Easing.bezier(0.65, 0, 0.35, 1);

function segment<T extends { f: number }>(keys: T[], frame: number): [T, T, number] {
  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame >= a.f && frame <= b.f) {
      const t = b.f === a.f ? 1 : interpolate(frame, [a.f, b.f], [0, 1], { easing: ease });
      return [a, b, t];
    }
  }
  const last = keys[keys.length - 1];
  return [last, last, 1];
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function cameraAt(frame: number) {
  const [a, b, t] = segment(CAMERA, frame);
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), s: lerp(a.s, b.s, t) };
}

export function cursorAt(frame: number) {
  const [a, b, t] = segment(CURSOR, frame);
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

export function pageToScreen(px: number, py: number, cam: { x: number; y: number; s: number }) {
  return {
    x: VIEWPORT.width / 2 + (px - cam.x) * cam.s,
    y: VIEWPORT.height / 2 + (py - cam.y) * cam.s,
  };
}
