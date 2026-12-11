import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import {
  CHROME_SIZE,
  CHROME_SRC,
  CLICKS,
  DURATION,
  F,
  NAV,
  PAGES,
  PROGRESS,
  SIDE,
  TOOLTIP,
  cameraAt,
  cursorAt,
  progressWidth,
  screenAt,
  scrollOf,
  tooltipAmount,
  type ScreenId,
} from "./timeline";

function Chrome() {
  const img = (offsetX: number) => (
    <Img
      src={staticFile(CHROME_SRC)}
      style={{
        position: "absolute",
        left: -offsetX,
        top: 0,
        width: CHROME_SIZE.width,
        height: CHROME_SIZE.height,
        maxWidth: "none",
      }}
    />
  );

  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: SIDE, height: 1400, overflow: "hidden" }}>
        {img(0)}
      </div>
      <div
        style={{
          position: "absolute",
          left: SIDE,
          top: 0,
          width: CHROME_SIZE.width - SIDE,
          height: NAV,
          overflow: "hidden",
        }}
      >
        {img(SIDE)}
      </div>
    </>
  );
}

/** Create and Topics scroll under the pinned nav. The cluster shots are framed by the camera alone. */
function Page({ screen, frame, scroll }: { screen: ScreenId; frame: number; scroll: number }) {
  const page = PAGES[screen];
  const pinned = screen === "create" || screen === "topics";
  const top = pinned ? NAV : 0;
  const offset = pinned ? NAV + scroll : scroll;

  return (
    <div style={{ position: "absolute", top, left: 0, width: 1440, height: 3200, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: -offset, width: page.width, height: page.height }}>
        <Img src={staticFile(page.src)} style={{ width: page.width, height: page.height, maxWidth: "none" }} />
        {screen === "started" && (
          <div
            style={{
              position: "absolute",
              left: PROGRESS.x,
              top: PROGRESS.y,
              width: progressWidth(frame),
              height: PROGRESS.height,
              borderRadius: PROGRESS.height / 2,
              background: PROGRESS.color,
            }}
          />
        )}
        {screen === "create" && tooltipAmount(frame) > 0.01 && (
          <Img
            src={staticFile(TOOLTIP.src)}
            style={{
              position: "absolute",
              left: TOOLTIP.x,
              top: TOOLTIP.y,
              width: TOOLTIP.width,
              height: TOOLTIP.height,
              maxWidth: "none",
              opacity: tooltipAmount(frame),
              transform: `scale(${0.92 + tooltipAmount(frame) * 0.08})`,
              transformOrigin: "50% 96%",
            }}
          />
        )}
      </div>
    </div>
  );
}

/** Create a Kafka cluster, watch it provision, open the topic step, then the users table. */
export function KafkaLoop() {
  const frame = useCurrentFrame();
  const screen = screenAt(frame);
  const scroll = scrollOf(screen, frame);
  const cam = cameraAt(frame);
  const scale = 1280 / cam.w;
  const cursor = cursorAt(frame);
  const pressed = pressAmount(frame, CLICKS);
  const fade = interpolate(frame, [0, 8, F.fadeOutStart, DURATION - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#ffffff", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 1440,
              height: 3200,
              transformOrigin: "0 0",
              transform: `translate(${-cam.x * scale}px, ${-cam.y * scale}px) scale(${scale})`,
              background: "#f1f1f1",
            }}
          >
            <Page screen={screen} frame={frame} scroll={scroll} />
            <Chrome />
          </div>
        </div>
        <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={CLICKS} />
        <Cursor x={cursor.x} y={cursor.y} pressed={pressed} />
      </div>
    </AbsoluteFill>
  );
}
