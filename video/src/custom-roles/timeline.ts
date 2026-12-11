import { Easing, interpolate } from "remotion";

export const FPS = 30;
export const DURATION = 436;
export const VIEWPORT = { width: 1280, height: 820 } as const;
/** Browser window in Figma page coordinates (template is 1286 wide). */
export const PAGE = { width: 1286, height: 965 } as const;

/** Figma IAM / RBAC tokens (DigitalOcean cloud UI). */
export const DO = {
  ink: "#031B4E",
  greyDark: "#5B6987",
  grey: "#8390AF",
  greyLight: "#E5E8ED",
  greyLightest: "#F3F5F9",
  blue: "#0061EB",
  blueTint: "#F3F8FF",
  white: "#FFFFFF",
} as const;

export const ROLE_NAME = "DevOps";
export const ROLE_DESCRIPTION = "vm and container management";

export const F = {
  clickName: 58,
  typeNameStart: 62,
  clickDescription: 96,
  typeDescriptionStart: 100,
  scrollStart: 136,
  scrollEnd: 176,
  clickCreate: 204,
  clickUpdate: 236,
  clickContinue: 296,
  modalIn: 304,
  hoverRequiredBy: 350,
  clickAdd: 404,
  modalOut: 410,
  fadeOutStart: 418,
} as const;

export const typedEnd = {
  name: F.typeNameStart + ROLE_NAME.length * 2,
  description: F.typeDescriptionStart + ROLE_DESCRIPTION.length,
};

/** How far the main column scrolls to bring the permission groups into view. */
export const SCROLL_DISTANCE = 700;

/** Page-space layout pulled from Figma frame 2912:18319. */
export const LAYOUT = {
  contentLeft: 240,
  nameInputTop: 451,
  descriptionInputTop: 565,
  groupsTop: 1084,
  summary: { left: 826, top: 117, width: 424 },
  requiredModal: { left: 443, top: 250, width: 600 },
} as const;

const SCROLLED_GROUP_TOP = LAYOUT.groupsTop - SCROLL_DISTANCE;

/** Page-space targets for the cursor (centres, after any scroll). */
export const TARGET = {
  nameInput: { x: 420, y: LAYOUT.nameInputTop + 24 },
  descriptionInput: { x: 470, y: LAYOUT.descriptionInputTop + 24 },
  createBox: { x: LAYOUT.contentLeft + 44, y: SCROLLED_GROUP_TOP + 40 + 24 },
  updateBox: { x: LAYOUT.contentLeft + 44, y: SCROLLED_GROUP_TOP + 40 + 48 * 2 + 24 },
  continueBtn: { x: 1096, y: 668 },
  requiredBy: { x: 611, y: 480 },
  addBtn: { x: 1006, y: 660 },
} as const;

type CameraKey = { f: number; x: number; y: number; s: number };

const WIDE = { x: PAGE.width / 2, y: 0, s: 0 };
const FORM = { x: 520, y: 430, s: 1.55 };
const PERMISSIONS = { x: 500, y: 500, s: 1.6 };
const SUMMARY = { x: 1000, y: 430, s: 1.38 };
const REQUIRED_MODAL = { x: 743, y: 478, s: 1.35 };

const CAMERA: CameraKey[] = [
  { f: 0, ...WIDE },
  { f: 22, ...WIDE },
  { f: 54, ...FORM },
  { f: 128, ...FORM },
  { f: 160, x: 560, y: 500, s: 1.2 },
  { f: 190, ...PERMISSIONS },
  { f: 248, ...PERMISSIONS },
  { f: 278, ...SUMMARY },
  { f: 300, ...SUMMARY },
  { f: 330, ...REQUIRED_MODAL },
  { f: DURATION, ...REQUIRED_MODAL },
];

type CursorKey = { f: number; x: number; y: number };

const CURSOR: CursorKey[] = [
  { f: 0, x: 900, y: 1000 },
  { f: 26, x: 900, y: 1000 },
  { f: 54, ...TARGET.nameInput },
  { f: 76, ...TARGET.nameInput },
  { f: 92, ...TARGET.descriptionInput },
  { f: 132, ...TARGET.descriptionInput },
  { f: 176, x: 620, y: 560 },
  { f: 198, ...TARGET.createBox },
  { f: 212, ...TARGET.createBox },
  { f: 232, ...TARGET.updateBox },
  { f: 246, ...TARGET.updateBox },
  { f: 290, ...TARGET.continueBtn },
  { f: 310, ...TARGET.continueBtn },
  { f: 346, ...TARGET.requiredBy },
  { f: 382, ...TARGET.requiredBy },
  { f: 398, ...TARGET.addBtn },
  { f: DURATION, ...TARGET.addBtn },
];

export const CLICKS = [F.clickName, F.clickDescription, F.clickCreate, F.clickUpdate, F.clickContinue, F.clickAdd];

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

/** Smallest zoom at which the page still covers the whole frame. */
const MIN_SCALE = Math.max(VIEWPORT.width / PAGE.width, VIEWPORT.height / PAGE.height);

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function cameraAt(frame: number) {
  const [a, b, t] = segment(CAMERA, frame);
  const s = Math.max(MIN_SCALE, lerp(Math.max(a.s, MIN_SCALE), Math.max(b.s, MIN_SCALE), t));
  const halfW = VIEWPORT.width / 2 / s;
  const halfH = VIEWPORT.height / 2 / s;
  return {
    x: clamp(lerp(a.x, b.x, t), halfW, PAGE.width - halfW),
    y: clamp(lerp(a.y, b.y, t), halfH, PAGE.height - halfH),
    s,
  };
}

export function cursorAt(frame: number) {
  const [a, b, t] = segment(CURSOR, frame);
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

export function scrollAt(frame: number) {
  return interpolate(frame, [F.scrollStart, F.scrollEnd], [0, SCROLL_DISTANCE], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function pageToScreen(px: number, py: number, cam: { x: number; y: number; s: number }) {
  return {
    x: VIEWPORT.width / 2 + (px - cam.x) * cam.s,
    y: VIEWPORT.height / 2 + (py - cam.y) * cam.s,
  };
}
