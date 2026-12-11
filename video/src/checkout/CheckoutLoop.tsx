import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import {
  B2B,
  DESKTOP_CLICKS,
  DURATION,
  F,
  PAGES,
  PHONE,
  PHONE_BUTTONS,
  PHONE_CLICKS,
  PHONE_FOR,
  VIEWPORT,
  cameraFor,
  cursorAt,
  cursorOpacity,
  panels,
  phoneEnter,
  phoneScroll,
  stepMotion,
  type Camera,
  type DesktopId,
  type PhoneId,
} from "./timeline";

function PageShot({ id, cam }: { id: keyof typeof PAGES; cam: Camera }) {
  const page = PAGES[id];
  const scale = VIEWPORT.width / cam.w;
  return (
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
  );
}

function PhoneShot({ id, offset }: { id: PhoneId; offset: number }) {
  const frame = useCurrentFrame();
  const page = PAGES[id];
  const innerW = PHONE.w - PHONE.pad * 2;
  const scale = innerW / page.width;
  const scroll = phoneScroll(frame, id);
  const btn = PHONE_BUTTONS[id];
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${offset}px)` }}>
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
          transform: `translateY(${-scroll * scale}px) scale(${scale})`,
        }}
      />
      <ClickRipple x={btn.x * scale} y={(btn.y - scroll) * scale} frame={frame} clicks={PHONE_CLICKS} />
    </div>
  );
}

function Phone() {
  const frame = useCurrentFrame();
  const enter = phoneEnter(frame);
  const motion = stepMotion(frame);
  const current = PHONE_FOR[motion.base];
  const next = motion.incoming ? PHONE_FOR[motion.incoming] : null;
  if (enter.opacity <= 0.01) return null;
  const travel = PHONE.h - PHONE.pad * 2;

  return (
    <div
      style={{
        position: "absolute",
        left: PHONE.x,
        top: PHONE.y,
        width: PHONE.w,
        height: PHONE.h,
        opacity: enter.opacity,
        transform: `translateY(${enter.y}px) rotate(${enter.rot}deg) scale(${enter.scale})`,
        transformOrigin: "50% 80%",
        borderRadius: PHONE.radius,
        padding: PHONE.pad,
        background: "linear-gradient(165deg, #3a3a40 0%, #121214 42%, #050506 100%)",
        boxShadow: "0 28px 64px rgba(15, 23, 42, 0.42), 0 6px 16px rgba(15, 23, 42, 0.22)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 16,
          borderRadius: PHONE.radius,
          background: "linear-gradient(180deg, rgba(255,255,255,0.38), rgba(255,255,255,0))",
        }}
      />
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: PHONE.screenRadius,
          overflow: "hidden",
          background: "#ffffff",
        }}
      >
        <PhoneShot id={current} offset={-motion.t * travel} />
        {next && <PhoneShot id={next} offset={(1 - motion.t) * travel} />}
      </div>
    </div>
  );
}

function DesktopStep({ id, offset }: { id: DesktopId; offset: number }) {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${offset}px)` }}>
      <PageShot id={id} cam={cameraFor(id, frame)} />
    </div>
  );
}

/** Settings slide away, then the shopper checkout zooms in and each step pushes up. */
export function CheckoutLoop() {
  const frame = useCurrentFrame();
  const { b2bX, shopX } = panels(frame);
  const motion = stepMotion(frame);
  const cursor = cursorAt(frame);
  const fade = interpolate(frame, [0, 8, F.fadeOutStart, DURATION - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#ffffff", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <div style={{ position: "absolute", inset: 0, transform: `translate3d(${b2bX}px, 0, 0)` }}>
          <div style={{ position: "absolute", inset: 0, transform: "scale(1.08)", transformOrigin: "58% 22%" }}>
            <PageShot id="b2b" cam={B2B} />
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translate3d(${shopX}px, 0, 0)`,
            boxShadow: shopX > 1 ? "-28px 0 48px rgba(15, 23, 42, 0.16)" : undefined,
          }}
        >
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#ffffff" }}>
            <DesktopStep id={motion.base} offset={-motion.t * VIEWPORT.height} />
            {motion.incoming && (
              <DesktopStep id={motion.incoming} offset={(1 - motion.t) * VIEWPORT.height} />
            )}
          </div>
          <Phone />
          <div style={{ position: "absolute", inset: 0, opacity: cursorOpacity(frame) }}>
            <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={DESKTOP_CLICKS} />
            <Cursor x={cursor.x} y={cursor.y} pressed={pressAmount(frame, DESKTOP_CLICKS)} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
