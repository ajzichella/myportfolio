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
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: SIDE,
          height: 1400,
          overflow: "hidden",
        }}
      >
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

/** Create a Kafka cluster, then topic, connection details, and Topics & Users. */
export function KafkaLoop() {
  const frame = useCurrentFrame();
  const screen = screenAt(frame);
  const page = PAGES[screen];
  const scroll = scrollOf(screen, frame);
  const cam = cameraAt(frame);
  const scale = 1280 / cam.w;
  const cursor = cursorAt(frame);
  const pressed = pressAmount(frame, CLICKS);
  const tip = screen === "create" ? tooltipAmount(frame) : 0;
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
            <div
              style={{
                position: "absolute",
                top: NAV,
                left: 0,
                width: 1440,
                height: 3000,
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", left: 0, top: -(NAV + scroll), width: page.width, height: page.height }}>
                <Img
                  src={staticFile(page.src)}
                  style={{ width: page.width, height: page.height, maxWidth: "none" }}
                />
                {tip > 0.01 && (
                  <Img
                    src={staticFile(TOOLTIP.src)}
                    style={{
                      position: "absolute",
                      left: TOOLTIP.x,
                      top: TOOLTIP.y,
                      width: TOOLTIP.width,
                      height: TOOLTIP.height,
                      maxWidth: "none",
                      opacity: tip,
                      transform: `scale(${0.92 + tip * 0.08})`,
                      transformOrigin: "50% 96%",
                    }}
                  />
                )}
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
              </div>
            </div>
            <Chrome />
          </div>
        </div>
        <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={CLICKS} />
        <Cursor x={cursor.x} y={cursor.y} pressed={pressed} />
      </div>
    </AbsoluteFill>
  );
}
