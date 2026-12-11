import { makeCamera, makePath, pageToScreen, progress, type CameraKey } from "../shared/keyframes";

export const FPS = 30;
export const DURATION = 460;
export const VIEWPORT = { width: 1280, height: 820 } as const;
/** Figma frame 4:6937 (Networking → DDoS Protection) in page px. */
export const PAGE = { width: 1440, height: 1610 } as const;

export const F = {
  barFill: 124,
  slackIn: 172,
  messageIn: 192,
  clickViewLogs: 288,
  slackOut: 292,
  clickRefresh: 342,
  rowUpdate: 354,
  toastIn: 370,
  fadeOutStart: 440,
} as const;

export const CLICKS = [F.clickViewLogs, F.clickRefresh] as const;

export const GREEN = "#0AA653";

/** AVG DDOS ATTACK bar (page px). */
export const ATTACK_BAR = { left: 696, top: 571, width: 208, height: 10, color: "#CA0C0C" } as const;
export const REFRESH_ICON = { left: 1103, top: 804, size: 20 } as const;
/**
 * DDoS log table. Separators sit at y 880, 948, 1019, 1090 and 1160;
 * the body below the header rule is what slides down to make room for a new row.
 */
export const LOG_TABLE = {
  left: 280,
  width: 1080,
  bodyTop: 881,
  bodyHeight: 280,
  rowHeight: 71,
  /** prod-drop1 droplet icon + name, from the first row. */
  resource: { left: 532, top: 881, width: 130, height: 67 },
  /** Green check + "Back online", from the Kubscluster row. */
  status: { left: 786, top: 949, width: 140, height: 70 },
  /** The "-" volume cell, from the Kubscluster row. */
  volume: { left: 1000, top: 949, width: 80, height: 70 },
  /** Row "..." menu, from the Kubscluster row. */
  kebab: { left: 1300, top: 949, width: 55, height: 70 },
} as const;
/** Newest event, inserted above the existing rows. Matches the webhook's event_ended clock time. */
export const NEW_EVENT_TIME = "01/25/2023, 22:01:17 EST";

/** Slack desktop window, drawn in screen space over the dimmed page. */
export const SLACK = {
  left: 190,
  top: 100,
  width: 900,
  height: 620,
  topBar: 40,
  sidebar: 230,
  header: 56,
  messageTop: 212,
  buttonTop: 500,
  buttonLeft: 294,
  buttonWidth: 150,
  buttonHeight: 32,
} as const;

/** Window enter/exit plus a push-in on the alert message; origin is window-local px. */
const SLACK_ZOOM = { start: F.messageIn + 12, duration: 32, amount: 0.2, originX: 560, originY: 380 } as const;

export function slackView(frame: number) {
  const enter = progress(frame, F.slackIn, 14);
  const exit = progress(frame, F.slackOut, 8);
  const zoom = progress(frame, SLACK_ZOOM.start, SLACK_ZOOM.duration);
  return {
    visible: enter * (1 - exit),
    enter,
    scale: (0.96 + enter * 0.04) * (1 + zoom * SLACK_ZOOM.amount) - exit * 0.03,
    translateY: (1 - enter) * 30 - exit * 16,
    originX: SLACK_ZOOM.originX,
    originY: SLACK_ZOOM.originY,
  };
}

function slackToScreen(x: number, y: number, frame: number) {
  const v = slackView(frame);
  return {
    x: SLACK.left + v.originX + (x - v.originX) * v.scale,
    y: SLACK.top + v.originY + v.translateY + (y - v.originY) * v.scale,
  };
}

const WIDE = { x: PAGE.width / 2, y: 0, s: 0 };
const PLAN = { x: 700, y: 336, s: 1.5 };
const PLAN_DRIFT = { x: 740, y: 336, s: 1.5 };
const OVERVIEW = { x: 820, y: 540, s: 1.18 };
const LOGS = { x: 812, y: 900, s: 1.2 };
const LOGS_PUSH = { x: 806, y: 896, s: 1.22 };

const CAMERA: CameraKey[] = [
  { f: 0, ...WIDE },
  { f: 20, ...WIDE },
  { f: 54, ...PLAN },
  { f: 92, ...PLAN_DRIFT },
  { f: 128, ...OVERVIEW },
  { f: F.slackOut + 4, ...OVERVIEW },
  { f: F.slackOut + 36, ...LOGS },
  { f: F.toastIn, ...LOGS },
  { f: DURATION, ...LOGS_PUSH },
];

export const cameraAt = makeCamera(CAMERA, VIEWPORT, PAGE);

const viewLogsButton = slackToScreen(
  SLACK.buttonLeft + 44,
  SLACK.buttonTop + SLACK.buttonHeight / 2 + 4,
  F.clickViewLogs,
);
const refreshLogs = pageToScreen(REFRESH_ICON.left + 40, REFRESH_ICON.top + 12, cameraAt(F.clickRefresh), VIEWPORT);

/** Cursor path in screen px. */
const CURSOR = [
  { f: 0, x: 1120, y: 330 },
  { f: 30, x: 1120, y: 330 },
  { f: 92, x: 1080, y: 640 },
  { f: 150, x: 760, y: 560 },
  { f: 236, x: 760, y: 560 },
  { f: F.clickViewLogs - 8, ...viewLogsButton },
  { f: F.clickViewLogs + 6, ...viewLogsButton },
  { f: F.clickRefresh - 8, ...refreshLogs },
  { f: F.clickRefresh + 6, ...refreshLogs },
  { f: F.clickRefresh + 40, x: 1090, y: 600 },
  { f: DURATION, x: 1090, y: 600 },
];

export const cursorAt = makePath(CURSOR);
