import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Figtree";
import { PageShell } from "./PageShell";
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
} from "./timeline";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

function Cursor({ x, y, pressed }: { x: number; y: number; pressed: number }) {
  return (
    <svg
      width={30}
      height={30}
      viewBox="0 0 24 24"
      style={{
        position: "absolute",
        left: x - 5,
        top: y - 3,
        transform: `scale(${1 - pressed * 0.14})`,
        transformOrigin: "5px 3px",
        filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.35))",
      }}
    >
      <path
        d="M5 3l14 8.2-6.3 1.4 3.9 6.9-2.6 1.5-3.9-7L5 18.4z"
        fill="#0b0f1a"
        stroke="#ffffff"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClickRipple({ x, y, frame }: { x: number; y: number; frame: number }) {
  return (
    <>
      {CLICKS.map((at) => {
        const t = interpolate(frame, [at, at + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        if (frame < at || t >= 1) return null;
        const size = 14 + t * 46;
        return (
          <div
            key={at}
            style={{
              position: "absolute",
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: "50%",
              border: `3px solid rgba(0, 174, 239, ${0.75 * (1 - t)})`,
              background: `rgba(0, 174, 239, ${0.18 * (1 - t)})`,
            }}
          />
        );
      })}
    </>
  );
}

/** Rebuild of the Figma IAM / RBAC "Create custom role" flow for the portfolio card loop. */
export function CustomRolesLoop() {
  const frame = useCurrentFrame();
  const cam = cameraAt(frame);
  const cursor = cursorAt(frame);
  const cursorScreen = pageToScreen(cursor.x, cursor.y, cam);
  const pressed = Math.max(
    ...CLICKS.map((at) =>
      interpolate(frame, [at - 3, at, at + 5], [0, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
  const fade = interpolate(frame, [0, 10, F.fadeOutStart, DURATION - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background:
          "radial-gradient(ellipse 80% 70% at 70% 35%, #0b3a78 0%, #071a3d 45%, #040b1c 100%)",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: PAGE.width,
            height: PAGE.height,
            transformOrigin: "0 0",
            transform: `translate(${VIEWPORT.width / 2 - cam.x * cam.s}px, ${
              VIEWPORT.height / 2 - cam.y * cam.s
            }px) scale(${cam.s})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: DO.white,
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "0 40px 90px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.08)",
            }}
          >
            <PageShell />
            <PermissionsPanel />
            <SummaryPanel />
            <RequiredModal />
          </div>
        </div>
        <ClickRipple x={cursorScreen.x} y={cursorScreen.y} frame={frame} />
        <Cursor x={cursorScreen.x} y={cursorScreen.y} pressed={pressed} />
      </div>
    </AbsoluteFill>
  );
}
