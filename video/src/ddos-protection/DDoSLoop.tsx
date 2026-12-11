import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Figtree";
import { DO } from "../custom-roles/timeline";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import { BackOnlineToast } from "./BackOnlineToast";
import { DDoSPage } from "./DDoSPage";
import { SlackAlert } from "./SlackAlert";
import { CLICKS, DURATION, F, PAGE, VIEWPORT, cameraAt, cursorAt } from "./timeline";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

/** Figma DDoS Protection: plan + overview, a Slack webhook alert, then the log flips to Back online. */
export function DDoSLoop() {
  const frame = useCurrentFrame();
  const cam = cameraAt(frame);
  const cursor = cursorAt(frame);
  const pressed = pressAmount(frame, CLICKS);
  const fade = interpolate(frame, [0, 8, F.fadeOutStart, DURATION - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ fontFamily, background: DO.white, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: PAGE.width,
            height: PAGE.height,
            overflow: "hidden",
            transformOrigin: "0 0",
            transform: `translate(${VIEWPORT.width / 2 - cam.x * cam.s}px, ${
              VIEWPORT.height / 2 - cam.y * cam.s
            }px) scale(${cam.s})`,
          }}
        >
          <DDoSPage />
        </div>
        <SlackAlert />
        <BackOnlineToast />
        <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={CLICKS} />
        <Cursor x={cursor.x} y={cursor.y} pressed={pressed} />
      </div>
    </AbsoluteFill>
  );
}
