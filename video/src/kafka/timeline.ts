import { interpolate } from "remotion";
import { ease, makePath } from "../shared/keyframes";

export const FPS = 30;
export const VIEWPORT = { width: 1280, height: 820 };
export const NAV = 71;
export const SIDE = 200;

const vh = (w: number) => (VIEWPORT.height * w) / VIEWPORT.width;

/**
 * Create form. The column ends near x=855, so the frame stops just past it
 * instead of showing the empty page to the right of the form.
 */
const CREATE_W = 920;
export const CREATE_CAM = { x: 0, y: 0, w: CREATE_W, h: vh(CREATE_W) };

/** Tight on the provisioning bar. Width is shorter than the bar, so the camera can travel it. */
const BAR_W = 250;
const BAR = { y: 96, w: BAR_W, h: vh(BAR_W) };
const BAR_TRACK = { x: 241, full: 500 };

/** Overview tabs, just below the provisioning bar so the bar has panned off. */
const TABS_W = 680;
const TABS_CAM = { x: 180, y: 196, w: TABS_W, h: vh(TABS_W) };

/** Overview tab with step 2, the Create Topic form, filling the cluster page. */
const FORM_W = 1255;
const FORM_CAM = { x: 0, y: 86, w: FORM_W, h: vh(FORM_W) };

/** Topics & Users. Content column, nav pinned, no sidebar. */
const TOPICS_W = 1240;
export const TOPICS_CAM = { x: SIDE, y: 0, w: TOPICS_W, h: vh(TOPICS_W) };

export const F = {
  scrollKafka: 12,
  atKafka: 48,
  scrollPlans: 66,
  atPlans: 102,
  scrollName: 120,
  atName: 156,
  scrollCost: 172,
  atCost: 210,
  hoverDetails: 222,
  leaveDetails: 262,
  atButton: 276,
  clickCreate: 292,
  zoomStart: 306,
  zoomEnd: 330,
  toStarted: 330,
  barPanEnd: 404,
  toTopic: 434,
  formEnd: 490,
  atTab: 524,
  clickTab: 540,
  toTopics: 558,
  scrollTopics: 572,
  topicsEnd: 640,
  fadeOutStart: 656,
} as const;

export const DURATION = 688;

const SCROLL = {
  kafka: 1017,
  plans: 1274,
  name: 1792,
  /** Tooltip top sits just under the nav; the create button stays in frame. */
  cost: 2208,
  /** Stops at the bottom border of the users table, before the add-user form. */
  topics: 168,
} as const;

const BUTTON_STAGE_Y = 2640 - SCROLL.cost;
const ZOOM_W = 420;
const ZOOM_BTN = {
  x: 370 - ZOOM_W * 0.5,
  y: BUTTON_STAGE_Y - vh(ZOOM_W) * 0.5,
  w: ZOOM_W,
  h: vh(ZOOM_W),
};

const createScroll = makePath([
  { f: 0, x: 0, y: 0 },
  { f: F.scrollKafka, x: 0, y: 0 },
  { f: F.atKafka, x: 0, y: SCROLL.kafka },
  { f: F.scrollPlans, x: 0, y: SCROLL.kafka },
  { f: F.atPlans, x: 0, y: SCROLL.plans },
  { f: F.scrollName, x: 0, y: SCROLL.plans },
  { f: F.atName, x: 0, y: SCROLL.name },
  { f: F.scrollCost, x: 0, y: SCROLL.name },
  { f: F.atCost, x: 0, y: SCROLL.cost },
  { f: DURATION, x: 0, y: SCROLL.cost },
]);

const topicsScroll = makePath([
  { f: 0, x: 0, y: 0 },
  { f: F.scrollTopics, x: 0, y: 0 },
  { f: F.topicsEnd, x: 0, y: SCROLL.topics },
  { f: DURATION, x: 0, y: SCROLL.topics },
]);

export type ScreenId = "create" | "started" | "topic" | "topics";

export function screenAt(frame: number): ScreenId {
  if (frame < F.toStarted) return "create";
  if (frame < F.toTopic) return "started";
  if (frame < F.toTopics) return "topic";
  return "topics";
}

export function scrollOf(id: ScreenId, frame: number) {
  if (id === "create") return createScroll(frame).y;
  if (id === "topics") return topicsScroll(frame).y;
  return 0;
}

export type Camera = { x: number; y: number; w: number; h: number };

function lerpCam(a: Camera, b: Camera, t: number): Camera {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    w: a.w + (b.w - a.w) * t,
    h: a.h + (b.h - a.h) * t,
  };
}

function eased(frame: number, from: number, to: number) {
  return interpolate(frame, [from, to], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Right edge of the blue fill, in page px. The export starts about a quarter full. */
function fillEdge(frame: number) {
  return BAR_TRACK.x + progressWidth(frame);
}

function barCam(frame: number): Camera {
  const edge = fillEdge(frame);
  const x = Math.min(600, Math.max(190, edge - BAR.w * 0.62));
  return { x, y: BAR.y, w: BAR.w, h: BAR.h };
}

export function cameraAt(frame: number): Camera {
  if (frame < F.zoomStart) return CREATE_CAM;
  if (frame < F.toStarted) return lerpCam(CREATE_CAM, ZOOM_BTN, eased(frame, F.zoomStart, F.zoomEnd));
  if (frame < F.barPanEnd) return barCam(frame);
  if (frame < F.toTopic) return lerpCam(barCam(F.barPanEnd), TABS_CAM, eased(frame, F.barPanEnd, F.toTopic));
  if (frame < F.formEnd) return lerpCam(TABS_CAM, FORM_CAM, eased(frame, F.toTopic, F.formEnd));
  if (frame < F.toTopics) return FORM_CAM;
  return TOPICS_CAM;
}

export function toScreen(stageX: number, stageY: number, cam: Camera) {
  return {
    x: ((stageX - cam.x) / cam.w) * VIEWPORT.width,
    y: ((stageY - cam.y) / cam.h) * VIEWPORT.height,
  };
}

/** Cursor in stage pixels (pageX, pageY − scroll). */
const cursorPath = makePath([
  { f: 0, x: 430, y: 280 },
  { f: F.scrollKafka, x: 430, y: 280 },
  { f: F.atKafka, x: 400, y: 1247 - SCROLL.kafka },
  { f: F.scrollPlans, x: 400, y: 1247 - SCROLL.kafka },
  { f: F.atPlans, x: 460, y: 1524 - SCROLL.plans },
  { f: F.scrollCost, x: 460, y: 1524 - SCROLL.plans },
  { f: F.hoverDetails, x: 612, y: 2466 - SCROLL.cost },
  { f: F.leaveDetails, x: 612, y: 2466 - SCROLL.cost },
  { f: F.atButton, x: 370, y: BUTTON_STAGE_Y },
  { f: F.toStarted, x: 370, y: BUTTON_STAGE_Y },
  { f: F.toStarted + 8, x: 340, y: 198 },
  { f: F.barPanEnd, x: 720, y: 198 },
  { f: F.toTopic, x: 480, y: 250 },
  { f: F.atTab, x: 562, y: 208 },
  { f: F.toTopics, x: 562, y: 208 },
  { f: F.scrollTopics, x: 640, y: 420 },
  { f: F.topicsEnd, x: 620, y: 900 - SCROLL.topics },
  { f: DURATION, x: 620, y: 900 - SCROLL.topics },
]);

export function cursorAt(frame: number) {
  const cam = cameraAt(frame);
  const p = cursorPath(frame);
  return toScreen(p.x, p.y, cam);
}

export const CLICKS = [F.clickCreate, F.clickTab] as const;

/** 0 hidden, 1 fully open. Pops while the cursor hovers "cluster details". */
export function tooltipAmount(frame: number) {
  const inn = interpolate(frame, [F.hoverDetails, F.hoverDetails + 8], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const out = interpolate(frame, [F.leaveDetails, F.leaveDetails + 6], [1, 0], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.min(inn, out);
}

/** Provisioning bar width in page px. */
export function progressWidth(frame: number) {
  const t = interpolate(frame, [F.toStarted + 10, F.barPanEnd - 12], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return 120 + (BAR_TRACK.full - 120) * t;
}

export const PAGES: Record<ScreenId, { src: string; width: number; height: number }> = {
  create: { src: "kafka-create@2x.png", width: 1440, height: 2892 },
  started: { src: "kafka-started@2x.png", width: 1255, height: 1915 },
  topic: { src: "kafka-topic@2x.png", width: 1255, height: 2115 },
  topics: { src: "kafka-topics@2x.png", width: 1440, height: 1267 },
};

export const CHROME_SRC = "kafka-create@2x.png";
export const CHROME_SIZE = { width: 1440, height: 2892 };
export const TOOLTIP = { src: "kafka-tooltip.png", x: 500, y: 2286, width: 240, height: 210 };
export const PROGRESS = { x: 241, y: 171, height: 8, color: "#0069FF" };
