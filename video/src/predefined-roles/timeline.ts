import { makeCamera, makePath, type CameraKey } from "../shared/keyframes";

export const FPS = 30;
export const DURATION = 300;
export const VIEWPORT = { width: 1280, height: 820 } as const;
/** Figma frame 745:8490 ("0 Settings") in page px. */
export const PAGE = { width: 1300, height: 1115 } as const;

export const F = {
  hoverKebab: 54,
  clickKebab: 62,
  menuOpen: 64,
  hoverChangeRole: 78,
  clickChangeRole: 88,
  menuClose: 90,
  modalOpen: 92,
  clickModifier: 128,
  clickConfirm: 184,
  modalClose: 188,
  roleSwap: 220,
  fadeOutStart: 282,
} as const;

export const CLICKS = [F.clickKebab, F.clickChangeRole, F.clickModifier, F.clickConfirm] as const;

/** jkuck-chang row in the Figma team table (page px). */
export const JKUCK_ROW = { top: 869, height: 72, left: 253, width: 1000 } as const;
export const KEBAB = { left: 1195, top: 885, size: 40 } as const;
/** Role cell crop: jkuck's "Member" and susanjohnson's "Modifier" share the same column. */
export const ROLE_CELL = { left: 562, width: 160, top: 884, height: 44, modifierSourceTop: 1024 } as const;

export const MENU = { right: 1235, top: 929, width: 200, itemHeight: 40 } as const;
export const MODAL = { left: 450, top: 290, width: 600 } as const;

export const TARGET = {
  kebab: { x: KEBAB.left + KEBAB.size / 2, y: KEBAB.top + KEBAB.size / 2 },
  changeRole: { x: MENU.right - 110, y: MENU.top + 8 + MENU.itemHeight / 2 },
  modifier: { x: MODAL.left + 220, y: MODAL.top + 353 },
  confirm: { x: MODAL.left + 568, y: MODAL.top + 744 },
} as const;

const WIDE = { x: PAGE.width / 2, y: 0, s: 0 };
const TABLE = { x: 820, y: 860, s: 1.45 };
const MENU_VIEW = { x: 900, y: 860, s: 1.6 };
const MODAL_TOP = { x: 750, y: 570, s: 1.3 };
const MODAL_FOOTER = { x: 750, y: 800, s: 1.3 };
const UPDATED = { x: 700, y: 880, s: 1.5 };

const CAMERA: CameraKey[] = [
  { f: 0, ...WIDE },
  { f: 18, ...WIDE },
  { f: 48, ...TABLE },
  { f: 52, ...TABLE },
  { f: 72, ...MENU_VIEW },
  { f: 90, ...MENU_VIEW },
  { f: 118, ...MODAL_TOP },
  { f: 146, ...MODAL_TOP },
  { f: 172, ...MODAL_FOOTER },
  { f: 190, ...MODAL_FOOTER },
  { f: 216, ...UPDATED },
  { f: DURATION, ...UPDATED },
];

const CURSOR = [
  { f: 0, x: 1060, y: 1190 },
  { f: 24, x: 1060, y: 1190 },
  { f: 58, ...TARGET.kebab },
  { f: 66, ...TARGET.kebab },
  { f: 82, ...TARGET.changeRole },
  { f: 92, ...TARGET.changeRole },
  { f: 124, ...TARGET.modifier },
  { f: 150, ...TARGET.modifier },
  { f: 178, ...TARGET.confirm },
  { f: 192, ...TARGET.confirm },
  { f: 224, x: 1090, y: 1080 },
  { f: DURATION, x: 1090, y: 1080 },
];

export const cameraAt = makeCamera(CAMERA, VIEWPORT, PAGE);
export const cursorAt = makePath(CURSOR);
