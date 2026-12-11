import { makePath } from "../shared/keyframes";

export const FPS = 30;
export const VIEWPORT = { width: 1280, height: 820 };
/** Full 1440 page so the pinned top nav (team, balance) is not cropped. */
export const STAGE = { width: 1440, height: (VIEWPORT.height * 1440) / VIEWPORT.width };
export const SCALE = VIEWPORT.width / STAGE.width;

export const NAV = 71;
export const SIDE = 200;

export const F = {
  scrollKafka: 14,
  atKafka: 54,
  scrollPlans: 78,
  atPlans: 116,
  scrollCreate: 148,
  atCreate: 192,
  clickCreate: 208,
  toStarted: 224,
  toTopic: 276,
  clickTopic: 328,
  toConnect: 344,
  clickContinue: 396,
  toNext: 412,
  clickTab: 460,
  toTopics: 476,
  scrollTopics: 494,
  topicsEnd: 548,
  fadeOutStart: 560,
} as const;

export const DURATION = 592;

const SCROLL = {
  kafka: 680,
  plans: 1140,
  create: 1780,
  started: 0,
  topic: 0,
  connect: 220,
  next: 8,
  topics: 300,
} as const;

const createScroll = makePath([
  { f: 0, x: 0, y: 0 },
  { f: F.scrollKafka, x: 0, y: 0 },
  { f: F.atKafka, x: 0, y: SCROLL.kafka },
  { f: F.scrollPlans, x: 0, y: SCROLL.kafka },
  { f: F.atPlans, x: 0, y: SCROLL.plans },
  { f: F.scrollCreate, x: 0, y: SCROLL.plans },
  { f: F.atCreate, x: 0, y: SCROLL.create },
  { f: DURATION, x: 0, y: SCROLL.create },
]);

const topicsScroll = makePath([
  { f: 0, x: 0, y: 0 },
  { f: F.scrollTopics, x: 0, y: 0 },
  { f: F.topicsEnd, x: 0, y: SCROLL.topics },
  { f: DURATION, x: 0, y: SCROLL.topics },
]);

export type ScreenId = "create" | "started" | "topic" | "connect" | "next" | "topics";

export function scrollOf(id: ScreenId, frame: number) {
  if (id === "create") return createScroll(frame).y;
  if (id === "topics") return topicsScroll(frame).y;
  return SCROLL[id];
}

/** Cursor in stage pixels. y is pageY - the scroll of the screen it sits on. */
const cursorPath = makePath([
  { f: 0, x: 430, y: 360 },
  { f: F.scrollKafka, x: 430, y: 360 },
  { f: F.atKafka, x: 400, y: 1246 - SCROLL.kafka },
  { f: F.scrollPlans, x: 400, y: 1246 - SCROLL.kafka },
  { f: F.atPlans, x: 460, y: 1520 - SCROLL.plans },
  { f: F.scrollCreate, x: 460, y: 1520 - SCROLL.plans },
  { f: F.atCreate, x: 370, y: 2640 - SCROLL.create },
  { f: F.toStarted, x: 370, y: 2640 - SCROLL.create },
  { f: F.toStarted + 18, x: 640, y: 460 - SCROLL.started },
  { f: F.toTopic, x: 640, y: 460 - SCROLL.started },
  { f: F.clickTopic - 14, x: 651, y: 866 - SCROLL.topic },
  { f: F.clickTopic, x: 651, y: 866 - SCROLL.topic },
  { f: F.toConnect, x: 651, y: 866 - SCROLL.topic },
  { f: F.clickContinue - 14, x: 652, y: 1051 - SCROLL.connect },
  { f: F.clickContinue, x: 652, y: 1051 - SCROLL.connect },
  { f: F.toNext, x: 652, y: 1051 - SCROLL.connect },
  { f: F.toNext + 18, x: 562, y: 205 - SCROLL.next },
  { f: F.clickTab, x: 562, y: 205 - SCROLL.next },
  { f: F.toTopics, x: 562, y: 205 - SCROLL.next },
  { f: F.scrollTopics, x: 620, y: 460 },
  { f: F.topicsEnd, x: 680, y: 980 - SCROLL.topics },
  { f: DURATION, x: 680, y: 980 - SCROLL.topics },
]);

export function cursorAt(frame: number) {
  const p = cursorPath(frame);
  return { x: p.x * SCALE, y: p.y * SCALE };
}

export const CLICKS = [F.clickCreate, F.clickTopic, F.clickContinue, F.clickTab] as const;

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
