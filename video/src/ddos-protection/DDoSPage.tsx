import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { DO } from "../custom-roles/timeline";
import { progress } from "../shared/keyframes";
import { ATTACK_BAR, F, GREEN, LOG_TABLE, NEW_EVENT_TIME, PAGE, REFRESH_ICON } from "./timeline";

/** Figma export of frame 4:6937 at 2x; the sidebar header is patched with the clean DO logo + Projects heading. */
const PAGE_SRC = staticFile("do-ddos-overview@2x.png");

export function PageCrop({ sourceLeft, sourceTop, width, height }: { sourceLeft: number; sourceTop: number; width: number; height: number }) {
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

function AttackBar() {
  const frame = useCurrentFrame();
  const t = progress(frame, F.barFill, 30);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: ATTACK_BAR.left - 4,
          top: ATTACK_BAR.top - 3,
          width: ATTACK_BAR.width + 8,
          height: ATTACK_BAR.height + 6,
          background: "#FFFFFF",
        }}
      />
      {t > 0 && (
        <div
          style={{
            position: "absolute",
            left: ATTACK_BAR.left,
            top: ATTACK_BAR.top,
            width: Math.max(ATTACK_BAR.height, t * ATTACK_BAR.width),
            height: ATTACK_BAR.height,
            borderRadius: ATTACK_BAR.height / 2,
            background: ATTACK_BAR.color,
            opacity: Math.min(1, t * 6),
          }}
        />
      )}
    </>
  );
}

function RefreshIcon() {
  const frame = useCurrentFrame();
  const turn = progress(frame, F.clickRefresh, 24);
  if (turn <= 0 || turn >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: REFRESH_ICON.left,
        top: REFRESH_ICON.top,
        width: REFRESH_ICON.size,
        height: REFRESH_ICON.size,
        borderRadius: "50%",
        overflow: "hidden",
        transform: `rotate(${turn * 360}deg)`,
      }}
    >
      <PageCrop sourceLeft={REFRESH_ICON.left} sourceTop={REFRESH_ICON.top} width={REFRESH_ICON.size} height={REFRESH_ICON.size} />
    </div>
  );
}

function CropAt({ box, left, top }: { box: { left: number; top: number; width: number; height: number }; left: number; top: number }) {
  return (
    <div style={{ position: "absolute", left, top }}>
      <PageCrop sourceLeft={box.left} sourceTop={box.top} width={box.width} height={box.height} />
    </div>
  );
}

/** A new prod-drop1 "Back online" event, built from the real table's cells. */
function NewLogRow() {
  const { left, resource, status, volume, kebab, rowHeight } = LOG_TABLE;
  return (
    <div style={{ position: "relative", width: LOG_TABLE.width, height: rowHeight, background: DO.white }}>
      <div
        style={{
          position: "absolute",
          left: 21,
          top: 0,
          height: rowHeight - 1,
          display: "flex",
          alignItems: "center",
          color: DO.ink,
          fontSize: 16,
          lineHeight: "24px",
        }}
      >
        {NEW_EVENT_TIME}
      </div>
      <CropAt box={resource} left={resource.left - left} top={(rowHeight - 1 - resource.height) / 2} />
      <CropAt box={status} left={status.left - left} top={0} />
      <CropAt box={volume} left={volume.left - left} top={0} />
      <CropAt box={kebab} left={kebab.left - left} top={0} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: DO.greyLight }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 1, background: DO.greyLight }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 1, background: DO.greyLight }} />
    </div>
  );
}

/** Inserts the new row under the header and slides the existing log down to make room. */
function LogInsert() {
  const frame = useCurrentFrame();
  const slide = progress(frame, F.rowUpdate, 14);
  const fade = progress(frame, F.rowUpdate + 14, 8);
  if (slide <= 0) return null;
  const { left, width, bodyTop, bodyHeight, rowHeight } = LOG_TABLE;
  const shift = slide * rowHeight;
  return (
    <>
      <div style={{ position: "absolute", left, top: bodyTop, width, height: bodyHeight + shift, background: DO.white }} />
      <div style={{ position: "absolute", left, top: bodyTop + shift, width, height: bodyHeight, overflow: "hidden" }}>
        <PageCrop sourceLeft={left} sourceTop={bodyTop} width={width} height={bodyHeight} />
      </div>
      {fade > 0 && (
        <div style={{ position: "absolute", left, top: bodyTop, width, height: rowHeight, opacity: fade }}>
          <NewLogRow />
        </div>
      )}
    </>
  );
}

function RowFlash() {
  const frame = useCurrentFrame();
  const flash = interpolate(frame, [F.rowUpdate + 14, F.rowUpdate + 22, F.rowUpdate + 56, F.rowUpdate + 86], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (flash <= 0) return null;
  const { left, width, bodyTop, rowHeight } = LOG_TABLE;
  return (
    <div
      style={{
        position: "absolute",
        left: left + 1,
        top: bodyTop,
        width: width - 2,
        height: rowHeight - 1,
        background: `rgba(10, 166, 83, ${0.1 * flash})`,
        boxShadow: `inset 3px 0 0 ${GREEN}`,
        opacity: flash,
      }}
    />
  );
}

export function DDoSPage() {
  return (
    <>
      <Img src={PAGE_SRC} style={{ position: "absolute", left: 0, top: 0, width: PAGE.width, height: PAGE.height }} />
      <AttackBar />
      <RefreshIcon />
      <LogInsert />
      <RowFlash />
    </>
  );
}
