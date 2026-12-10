import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Figtree";
import { DO } from "../custom-roles/timeline";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import { pageToScreen } from "../shared/keyframes";
import { ChangeRoleModal } from "./ChangeRoleModal";
import { TeamTable } from "./TeamTable";
import { CLICKS, DURATION, F, PAGE, VIEWPORT, cameraAt, cursorAt } from "./timeline";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

/** Figma IAM / RBAC: change jkuck-chang from Member to Modifier via the row menu and Change Role modal. */
export function PredefinedRolesLoop() {
  const frame = useCurrentFrame();
  const cam = cameraAt(frame);
  const cursor = cursorAt(frame);
  const cursorScreen = pageToScreen(cursor.x, cursor.y, cam, VIEWPORT);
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
          <TeamTable />
          <ChangeRoleModal />
        </div>
        <ClickRipple x={cursorScreen.x} y={cursorScreen.y} frame={frame} clicks={CLICKS} />
        <Cursor x={cursorScreen.x} y={cursorScreen.y} pressed={pressed} />
      </div>
    </AbsoluteFill>
  );
}
