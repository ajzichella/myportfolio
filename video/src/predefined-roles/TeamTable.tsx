import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { DO } from "../custom-roles/timeline";
import { Text } from "../custom-roles/ui";
import { progress } from "../shared/keyframes";
import { F, JKUCK_ROW, KEBAB, MENU, PAGE, ROLE_CELL } from "./timeline";

/** Figma export of frame 745:8490 at 2x (Settings → Team, members table). */
const PAGE_SRC = staticFile("do-team-settings@2x.png");

function PageCrop({ sourceLeft, sourceTop, width, height }: { sourceLeft: number; sourceTop: number; width: number; height: number }) {
  return (
    <div style={{ position: "relative", width, height, overflow: "hidden" }}>
      <Img
        src={PAGE_SRC}
        style={{
          position: "absolute",
          left: -sourceLeft,
          top: -sourceTop,
          width: PAGE.width,
          height: PAGE.height,
          maxWidth: "none",
        }}
      />
    </div>
  );
}

/** Swaps jkuck's "Member" for the real "Modifier" cell cropped from the susanjohnson row. */
function RoleCell() {
  const frame = useCurrentFrame();
  const t = progress(frame, F.roleSwap, 14);
  if (t <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: ROLE_CELL.left,
        top: ROLE_CELL.top,
        width: ROLE_CELL.width,
        height: ROLE_CELL.height,
        overflow: "hidden",
        background: DO.white,
      }}
    >
      <div style={{ position: "absolute", top: -t * ROLE_CELL.height }}>
        <PageCrop sourceLeft={ROLE_CELL.left} sourceTop={ROLE_CELL.top} width={ROLE_CELL.width} height={ROLE_CELL.height} />
      </div>
      <div style={{ position: "absolute", top: (1 - t) * ROLE_CELL.height }}>
        <PageCrop
          sourceLeft={ROLE_CELL.left}
          sourceTop={ROLE_CELL.modifierSourceTop}
          width={ROLE_CELL.width}
          height={ROLE_CELL.height}
        />
      </div>
    </div>
  );
}

function RowFlash() {
  const frame = useCurrentFrame();
  const flash = interpolate(frame, [F.roleSwap - 2, F.roleSwap + 6, F.roleSwap + 36, F.roleSwap + 60], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (flash <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: JKUCK_ROW.left + 1,
        top: JKUCK_ROW.top + 1,
        width: JKUCK_ROW.width - 2,
        height: JKUCK_ROW.height - 1,
        background: `rgba(0, 97, 235, ${0.1 * flash})`,
        boxShadow: `inset 3px 0 0 rgba(0, 97, 235, ${flash})`,
      }}
    />
  );
}

function KebabState() {
  const frame = useCurrentFrame();
  const hover = interpolate(frame, [F.hoverKebab, F.hoverKebab + 4, F.menuClose, F.menuClose + 4], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (hover <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: KEBAB.left,
        top: KEBAB.top,
        width: KEBAB.size,
        height: KEBAB.size,
        borderRadius: 3,
        background: `rgba(3, 27, 78, ${0.08 * hover})`,
      }}
    />
  );
}

function RowMenu() {
  const frame = useCurrentFrame();
  const open = progress(frame, F.menuOpen, 6);
  const close = progress(frame, F.menuClose, 4);
  const visible = open * (1 - close);
  if (visible <= 0) return null;
  const hover = interpolate(frame, [F.hoverChangeRole, F.hoverChangeRole + 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const item = (label: string, color: string, hovered = 0) => (
    <div
      style={{
        height: MENU.itemHeight,
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
        background: hovered > 0 ? `rgba(0, 97, 235, ${0.07 * hovered})` : undefined,
      }}
    >
      <Text color={hovered > 0.5 ? DO.blue : color}>{label}</Text>
    </div>
  );
  return (
    <div
      style={{
        position: "absolute",
        left: MENU.right - MENU.width,
        top: MENU.top,
        width: MENU.width,
        padding: "8px 0",
        boxSizing: "border-box",
        background: DO.white,
        border: `1px solid ${DO.greyLight}`,
        borderRadius: 3,
        boxShadow: "0 8px 24px rgba(3, 27, 78, 0.16), 0 2px 6px rgba(3, 27, 78, 0.08)",
        opacity: visible,
        transform: `translateY(${(1 - open) * -6}px)`,
        transformOrigin: "100% 0",
      }}
    >
      {item("Change role", DO.ink, hover)}
      {item("Remove member", "#CF1A2A")}
    </div>
  );
}

export function TeamTable() {
  return (
    <>
      <Img src={PAGE_SRC} style={{ position: "absolute", left: 0, top: 0, width: PAGE.width, height: PAGE.height }} />
      <KebabState />
      <RoleCell />
      <RowFlash />
      <RowMenu />
    </>
  );
}
