import type { CSSProperties, ReactNode } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DO } from "./timeline";

export function Checkbox({
  checkedAt,
  faded = false,
  style,
}: {
  checkedAt: number | null;
  faded?: boolean;
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const checked = checkedAt != null && frame >= checkedAt;
  const pop =
    checkedAt == null
      ? 0
      : spring({ frame: frame - checkedAt, fps, config: { damping: 12, stiffness: 220 } });

  return (
    <div
      style={{
        position: "relative",
        width: 16,
        height: 16,
        flexShrink: 0,
        opacity: faded && checked ? 0.35 : 1,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 2,
          border: `1px solid ${checked ? DO.blue : DO.greyDark}`,
          background: checked ? DO.blue : DO.white,
          transform: checked ? `scale(${0.82 + pop * 0.18})` : undefined,
        }}
      />
      {checked && (
        <Img
          src={staticFile("icons/checkmark-16.svg")}
          style={{
            position: "absolute",
            inset: 0,
            width: 16,
            height: 16,
            clipPath: `inset(0 ${100 - Math.min(1, pop * 1.2) * 100}% 0 0)`,
          }}
        />
      )}
    </div>
  );
}

/** Number that flips upward when it changes; flashes a light-blue tint on change frames. */
export function RollingValue({
  steps,
  suffix = "",
  style,
}: {
  steps: { at: number; value: string }[];
  suffix?: string | ((value: string) => string);
  style?: CSSProperties;
}) {
  const suffixFor = (value: string) => (typeof suffix === "function" ? suffix(value) : suffix);
  const frame = useCurrentFrame();
  let index = 0;
  for (let i = 0; i < steps.length; i += 1) {
    if (frame >= steps[i].at) index = i;
  }
  const current = steps[index];
  const previous = index > 0 ? steps[index - 1] : null;
  const t = previous
    ? interpolate(frame, [current.at, current.at + 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <span style={{ display: "inline-flex", alignItems: "center", verticalAlign: "top", ...style }}>
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          overflow: "hidden",
          height: "1.5em",
          alignItems: "center",
        }}
      >
        {previous && t < 1 && (
          <span style={{ position: "absolute", right: 0, transform: `translateY(${-t * 100}%)`, opacity: 1 - t }}>
            {previous.value}
          </span>
        )}
        <span style={{ transform: `translateY(${(1 - t) * 100}%)`, opacity: t }}>{current.value}</span>
      </span>
      <span style={{ whiteSpace: "pre" }}>{suffixFor(current.value)}</span>
    </span>
  );
}

export function flashAmount(frame: number, at: number[]) {
  let amount = 0;
  for (const f of at) {
    amount = Math.max(
      amount,
      interpolate(frame, [f, f + 4, f + 28], [0, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
  }
  return amount;
}

export function Text({
  children,
  size = 16,
  weight = 400,
  color = DO.ink,
  style,
}: {
  children: ReactNode;
  size?: number;
  weight?: number;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <span style={{ fontSize: size, fontWeight: weight, color, lineHeight: 1.5, ...style }}>
      {children}
    </span>
  );
}

export function Button({
  children,
  pressedAt,
  variant = "primary",
  style,
}: {
  children: ReactNode;
  pressedAt: number;
  variant?: "primary" | "text";
  style?: CSSProperties;
}) {
  const frame = useCurrentFrame();
  const press = interpolate(frame, [pressedAt - 2, pressedAt, pressedAt + 12], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const primary = variant === "primary";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 3,
        padding: "12px 16px",
        background: primary ? (press > 0 ? "#004fc4" : DO.blue) : "transparent",
        color: primary ? DO.white : DO.blue,
        fontSize: 16,
        fontWeight: 600,
        transform: `scale(${1 - press * 0.04})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
