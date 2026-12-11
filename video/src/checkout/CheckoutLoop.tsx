import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import {
  B2B_CAM,
  DESKTOP_CAM,
  DESKTOP_CLICKS,
  DURATION,
  F,
  PAGES,
  PHONE,
  PHONE_BUTTONS,
  PHONE_CLICKS,
  PHONE_FOR,
  VIEWPORT,
  b2bOpacity,
  b2bZoom,
  cursorAt,
  cursorOpacity,
  desktopOpacity,
  desktopZoom,
  phoneEnter,
  phoneScroll,
  stepBlend,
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

function PhoneShot({ id, opacity }: { id: PhoneId; opacity: number }) {
  const frame = useCurrentFrame();
  if (opacity <= 0.01) return null;
  const page = PAGES[id];
  const innerW = PHONE.w - PHONE.pad * 2;
  const scale = innerW / page.width;
  const scroll = phoneScroll(frame, id);
  const btn = PHONE_BUTTONS[id];
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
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
      <ClickRipple
        x={btn.x * scale}
        y={(btn.y - scroll) * scale}
        frame={frame}
        clicks={PHONE_CLICKS}
      />
    </div>
  );
}

function Phone({ opacity }: { opacity: number }) {
  const frame = useCurrentFrame();
  const enter = phoneEnter(frame);
  const blend = stepBlend(frame);
  const current = PHONE_FOR[blend.current];
  const next = blend.next ? PHONE_FOR[blend.next] : null;
  if (opacity <= 0.01 && enter.opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: PHONE.x,
        top: PHONE.y,
        width: PHONE.w,
        height: PHONE.h,
        opacity: opacity * enter.opacity,
        transform: `translateY(${enter.y}px) rotate(${enter.rot}deg) scale(${enter.scale})`,
        transformOrigin: "50% 70%",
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
          height: 18,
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
        <PhoneShot id={current} opacity={next ? 1 - blend.nextOpacity : 1} />
        {next && <PhoneShot id={next} opacity={blend.nextOpacity} />}
      </div>
    </div>
  );
}

function DesktopStep({ id, opacity }: { id: DesktopId; opacity: number }) {
  if (opacity <= 0.01) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <PageShot id={id} cam={DESKTOP_CAM} />
    </div>
  );
}

/** Settings fill the frame, then desktop checkout and a floating phone play the same steps. */
export function CheckoutLoop() {
  const frame = useCurrentFrame();
  const blend = stepBlend(frame);
  const settings = b2bOpacity(frame);
  const shop = desktopOpacity(frame);
  const cursor = cursorAt(frame);
  const fade = interpolate(frame, [0, 8, F.fadeOutStart, DURATION - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = (amount: number) => (amount > 0.2 ? `blur(${amount}px)` : undefined);

  return (
    <AbsoluteFill style={{ background: "#ffffff", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: shop,
            transform: `scale(${desktopZoom(frame)})`,
            transformOrigin: "42% 46%",
            filter: blur((1 - shop) * 5),
          }}
        >
          <DesktopStep id={blend.current} opacity={blend.next ? 1 - blend.nextOpacity : 1} />
          {blend.next && <DesktopStep id={blend.next} opacity={blend.nextOpacity} />}
        </div>

        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: settings,
            transform: `scale(${b2bZoom(frame)})`,
            transformOrigin: "58% 22%",
            filter: blur((1 - settings) * 7),
          }}
        >
          <PageShot id="b2b" cam={B2B_CAM} />
          {frame < F.shopIn && (
            <div style={{ position: "absolute", inset: 0, opacity: cursorOpacity(frame) }}>
              <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={DESKTOP_CLICKS} />
              <Cursor x={cursor.x} y={cursor.y} pressed={pressAmount(frame, DESKTOP_CLICKS)} />
            </div>
          )}
        </div>

        <Phone opacity={shop} />

        {frame >= F.shopIn && (
          <div style={{ position: "absolute", inset: 0, opacity: cursorOpacity(frame) }}>
            <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={DESKTOP_CLICKS} />
            <Cursor x={cursor.x} y={cursor.y} pressed={pressAmount(frame, DESKTOP_CLICKS)} />
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
}
