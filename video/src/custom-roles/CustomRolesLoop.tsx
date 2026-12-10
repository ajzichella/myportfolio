import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Figtree";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import { PageChrome, PageHeader } from "./PageShell";
import { PermissionsPanel } from "./PermissionsPanel";
import { RequiredModal } from "./RequiredModal";
import { SummaryPanel } from "./SummaryPanel";
import {
  CLICKS,
  DO,
  DURATION,
  F,
  PAGE,
  VIEWPORT,
  cameraAt,
  cursorAt,
  pageToScreen,
  scrollAt,
} from "./timeline";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

/** Rebuild of the Figma IAM / RBAC "Create custom role" step for the portfolio card loop. */
export function CustomRolesLoop() {
  const frame = useCurrentFrame();
  const cam = cameraAt(frame);
  const scroll = scrollAt(frame);
  const cursor = cursorAt(frame);
  const cursorScreen = pageToScreen(cursor.x, cursor.y, cam);
  const pressed = pressAmount(frame, CLICKS);
  /* Ends on "Add permissions and continue" and dips through white so the loop seam reads as a reset. */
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
            background: DO.white,
            transformOrigin: "0 0",
            transform: `translate(${VIEWPORT.width / 2 - cam.x * cam.s}px, ${
              VIEWPORT.height / 2 - cam.y * cam.s
            }px) scale(${cam.s})`,
          }}
        >
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${-scroll}px)` }}>
            <PageHeader />
            <PermissionsPanel />
          </div>
          <SummaryPanel />
          <PageChrome />
          <RequiredModal />
        </div>
        <ClickRipple x={cursorScreen.x} y={cursorScreen.y} frame={frame} clicks={CLICKS} />
        <Cursor x={cursorScreen.x} y={cursorScreen.y} pressed={pressed} />
      </div>
    </AbsoluteFill>
  );
}
