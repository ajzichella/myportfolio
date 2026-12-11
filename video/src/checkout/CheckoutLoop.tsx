import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import { CLICKS, DURATION, F, PAGES, cameraAt, cursorAt, screenAt } from "./timeline";

/** B2B checkout settings, then the saved-shopper flow, then the same flow on a phone. */
export function CheckoutLoop() {
  const frame = useCurrentFrame();
  const page = PAGES[screenAt(frame)];
  const cam = cameraAt(frame);
  const scale = 1280 / cam.w;
  const cursor = cursorAt(frame);
  const fade = interpolate(frame, [0, 8, F.fadeOutStart, DURATION - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#ffffff", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <Img
            src={staticFile(page.src)}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: page.width,
              height: page.height,
              maxWidth: "none",
              transformOrigin: "0 0",
              transform: `translate(${-cam.x * scale}px, ${-cam.y * scale}px) scale(${scale})`,
            }}
          />
        </div>
        <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={CLICKS} />
        <Cursor x={cursor.x} y={cursor.y} pressed={pressAmount(frame, CLICKS)} />
      </div>
    </AbsoluteFill>
  );
}
