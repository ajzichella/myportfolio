import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DO } from "../custom-roles/timeline";
import { PageCrop } from "./DDoSPage";
import { F, VIEWPORT } from "./timeline";

/** Plan card illustration (shrimp on the blue globe) and the log's Success-24 icon, in page px. */
const ILLUSTRATION = { left: 280, top: 257, width: 182, height: 102 } as const;
const SUCCESS_ICON = { left: 791, top: 971, size: 24 } as const;
const BANNER = { width: 540, height: ILLUSTRATION.height } as const;
const SCALE = 1.16;

/** "Back online" banner in the style of the Manage your DDoS plan card. */
export function BackOnlineToast() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < F.toastIn) return null;
  const enter = spring({ frame: frame - F.toastIn, fps, config: { damping: 15, stiffness: 150 } });
  const check = spring({ frame: frame - F.toastIn - 8, fps, config: { damping: 10, stiffness: 220 } });

  return (
    <div
      style={{
        position: "absolute",
        left: VIEWPORT.width - 28 - BANNER.width * SCALE,
        top: 28,
        width: BANNER.width,
        height: BANNER.height,
        transformOrigin: "0 0",
        transform: `translateX(${(1 - enter) * 70}px) scale(${SCALE})`,
        opacity: Math.min(1, enter * 2.5),
        background: DO.white,
        borderRadius: 3,
        overflow: "hidden",
        boxShadow: "0 14px 34px rgba(3, 27, 78, 0.18), 0 2px 6px rgba(3, 27, 78, 0.1)",
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0 }}>
        <PageCrop sourceLeft={ILLUSTRATION.left} sourceTop={ILLUSTRATION.top} width={ILLUSTRATION.width} height={ILLUSTRATION.height} />
      </div>
      <div style={{ position: "absolute", left: ILLUSTRATION.width + 18, right: 18, top: 15 }}>
        <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.5, letterSpacing: 1, textTransform: "uppercase", color: DO.ink }}>
          Back online
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
          <div style={{ flexShrink: 0, marginTop: 0, transform: `scale(${check})` }}>
            <PageCrop sourceLeft={SUCCESS_ICON.left} sourceTop={SUCCESS_ICON.top} width={SUCCESS_ICON.size} height={SUCCESS_ICON.size} />
          </div>
          <div style={{ fontSize: 16, lineHeight: 1.5, color: DO.greyDark }}>
            Your resource is back online after recovering from the{" "}
            <span style={{ color: DO.blue, textDecoration: "underline" }}>Blackhole</span>.
          </div>
        </div>
      </div>
    </div>
  );
}
