import { interpolate } from "remotion";
import { ease, makePath } from "../shared/keyframes";

export const FPS = 30;
export const VIEWPORT = { width: 1280, height: 820 };
export const NAV = 71;
export const SIDE = 200;

/** Wide shot: sidebar plus the full create page. */
export const FULL = { x: 0, y: 0, w: 1440, h: (VIEWPORT.height * 1440) / VIEWPORT.width };
/** After create: everything to the right of the sidebar, so the top nav stays whole. */
const ZOOM_W = 1240;
export const ZOOMED = { x: SIDE, y: 0, w: ZOOM_W, h: (VIEWPORT.height * ZOOM_W) / VIEWPORT.width };

export const F = {
  scrollKafka: 12,
  atKafka: 50,
  scrollPlans: 70,
  atPlans: 104,
  scrollCreate: 128,
  atCost: 168,
  hoverDetails: 190,
  leaveDetails: 236,
  atButton: 256,
  clickCreate: 272,
  zoomStart: 286,
  zoomEnd: 314,
  toStarted: 314,
  progressEnd: 378,
  toTopic: 418,
  clickTopic: 466,
  toConnect: 482,
  clickContinue: 534,
  toNext: 550,
  clickTab: 598,
  toTopics: 614,
  scrollTopics: 630,
  topicsEnd: 686,
  fadeOutStart: 702,
} as const;

export const DURATION = 734;

const SCROLL = {
  kafka: 680,
  plans: 1140,
  create: 1780,
  started: 0,
  topic: 100,
  connect: 318,
  next: 16,
  topics: 460,
} as const;

/** Stage y of the create button while the form is scrolled to the cost section. */
const BUTTON_STAGE_Y = 2640 - SCROLL.create;
/** Zoom into the cost + button, dropping the sidebar and the top of the form. */
const ZOOM_INTO = {
  x: SIDE,
  y: BUTTON_STAGE_Y - ZOOMED.h * 0.78,
  w: ZOOMED.w,
  h: ZOOMED.h,
};

const createScroll = makePath([
  { f: 0, x: 0, y: 0 },
  { f: F.scrollKafka, x: 0, y: 0 },
  { f: F.atKafka, x: 0, y: SCROLL.kafka },
  { f: F.scrollPlans, x: 0, y: SCROLL.kafka },
  { f: F.atPlans, x: 0, y: SCROLL.plans },
  { f: F.scrollCreate, x: 0, y: SCROLL.plans },
  { f: F.atCost, x: 0, y: SCROLL.create },
  { f: DURATION, x: 0, y: SCROLL.create },
]);

const topicsScroll = makePath([
  { f: 0, x: 0, y: 0 },
  { f: F.scrollTopics, x: 0, y: 0 },
  { f: F.topicsEnd, x: 0, y: SCROLL.topics },
  { f: DURATION, x: 0, y: SCROLL.topics },
]);

export type ScreenId = "create" | "started" | "topic" | "connect" | "next" | "topics";

export function screenAt(frame: number): ScreenId {
  if (frame < F.toStarted) return "create";
  if (frame < F.toTopic) return "started";
  if (frame < F.toConnect) return "topic";
  if (frame < F.toNext) return "connect";
  if (frame < F.toTopics) return "next";
  return "topics";
}

export function scrollOf(id: ScreenId, frame: number) {
  if (id === "create") return createScroll(frame).y;
  if (id === "topics") return topicsScroll(frame).y;
  return SCROLL[id];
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

export function cameraAt(frame: number): Camera {
  if (frame < F.zoomStart) return FULL;
  if (frame >= F.toStarted) return ZOOMED;
  const t = interpolate(frame, [F.zoomStart, F.zoomEnd], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return lerpCam(FULL, ZOOM_INTO, t);
}

export function toScreen(stageX: number, stageY: number, cam: Camera) {
  return {
    x: ((stageX - cam.x) / cam.w) * VIEWPORT.width,
    y: ((stageY - cam.y) / cam.h) * VIEWPORT.height,
  };
}

/** Cursor in stage pixels (pageX, pageY − scroll). */
const cursorPath = makePath([
  { f: 0, x: 430, y: 360 },
  { f: F.scrollKafka, x: 430, y: 360 },
  { f: F.atKafka, x: 400, y: 1246 - SCROLL.kafka },
  { f: F.scrollPlans, x: 400, y: 1246 - SCROLL.kafka },
  { f: F.atPlans, x: 460, y: 1520 - SCROLL.plans },
  { f: F.scrollCreate, x: 460, y: 1520 - SCROLL.plans },
  { f: F.hoverDetails, x: 612, y: 2466 - SCROLL.create },
  { f: F.leaveDetails, x: 612, y: 2466 - SCROLL.create },
  { f: F.atButton, x: 370, y: BUTTON_STAGE_Y },
  { f: F.toStarted, x: 370, y: BUTTON_STAGE_Y },
  { f: F.toStarted + 10, x: 520, y: 360 },
  { f: F.toTopic, x: 520, y: 360 },
  { f: F.clickTopic - 12, x: 651, y: 866 - SCROLL.topic },
  { f: F.toConnect, x: 651, y: 866 - SCROLL.topic },
  { f: F.clickContinue - 12, x: 652, y: 1051 - SCROLL.connect },
  { f: F.toNext, x: 652, y: 1051 - SCROLL.connect },
  { f: F.clickTab - 12, x: 562, y: 205 - SCROLL.next },
  { f: F.toTopics, x: 562, y: 205 - SCROLL.next },
  { f: F.scrollTopics, x: 640, y: 480 },
  { f: F.topicsEnd, x: 680, y: 1000 - SCROLL.topics },
  { f: DURATION, x: 680, y: 1000 - SCROLL.topics },
]);

export function cursorAt(frame: number) {
  const cam = cameraAt(frame);
  const p = cursorPath(frame);
  return toScreen(p.x, p.y, cam);
}

export const CLICKS = [F.clickCreate, F.clickTopic, F.clickContinue, F.clickTab] as const;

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

/** Provisioning bar width in page px. The export starts about a quarter full. */
export function progressWidth(frame: number) {
  const t = interpolate(frame, [F.toStarted + 8, F.progressEnd], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return 120 + (500 - 120) * t;
}

export const PAGES: Record<ScreenId, { src: string; width: number; height: number }> = {
  create: { src: "kafka-create@2x.png", width: 1440, height: 2892 },
  started: { src: "kafka-started@2x.png", width: 1255, height: 1915 },
  topic: { src: "kafka-topic@2x.png", width: 1255, height: 2115 },
  connect: { src: "kafka-connect@2x.png", width: 1255, height: 2244 },
  next: { src: "kafka-next@2x.png", width: 1255, height: 1895 },
  topics: { src: "kafka-topics@2x.png", width: 1440, height: 1267 },
};

export const CHROME_SRC = "kafka-create@2x.png";
export const CHROME_SIZE = { width: 1440, height: 2892 };
export const TOOLTIP = { src: "kafka-tooltip.png", x: 500, y: 2286, width: 240, height: 210 };
export const PROGRESS = { x: 241, y: 171, height: 8, color: "#0069FF" };

/** Bottom of the cluster header + tab row. Stays pinned on every Overview step. */
export const OVERVIEW_PIN: Partial<Record<ScreenId, number>> = {
  started: 240,
  topic: 234,
  connect: 234,
  next: 234,
};
