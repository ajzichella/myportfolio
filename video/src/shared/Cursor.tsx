import { interpolate } from "remotion";

export function Cursor({ x, y, pressed }: { x: number; y: number; pressed: number }) {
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

export function ClickRipple({
  x,
  y,
  frame,
  clicks,
}: {
  x: number;
  y: number;
  frame: number;
  clicks: readonly number[];
}) {
  return (
    <>
      {clicks.map((at) => {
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

/** 0 → 1 → 0 pulse around each click, for the cursor's press-down scale. */
export function pressAmount(frame: number, clicks: readonly number[]) {
  return Math.max(
    0,
    ...clicks.map((at) =>
      interpolate(frame, [at - 3, at, at + 5], [0, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );
}
