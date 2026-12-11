import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ClickRipple, Cursor, pressAmount } from "../shared/Cursor";
import {
  CHROME_SIZE,
  CHROME_SRC,
  CLICKS,
  DURATION,
  F,
  NAV,
  PAGES,
  SCALE,
  SIDE,
  STAGE,
  ScreenId,
  cursorAt,
  scrollOf,
} from "./timeline";

const FADE = 12;

function screenOpacity(frame: number, enter: number | null, exit: number | null) {
  const inn =
    enter == null
      ? 1
      : interpolate(frame, [enter, enter + FADE], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const out =
    exit == null
      ? 1
      : interpolate(frame, [exit, exit + FADE], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  return inn * out;
}

const BEATS: { id: ScreenId; enter: number | null; exit: number | null }[] = [
  { id: "create", enter: null, exit: F.toStarted },
  { id: "started", enter: F.toStarted, exit: F.toTopic },
  { id: "topic", enter: F.toTopic, exit: F.toConnect },
  { id: "connect", enter: F.toConnect, exit: F.toNext },
  { id: "next", enter: F.toNext, exit: F.toTopics },
  { id: "topics", enter: F.toTopics, exit: null },
];

function Screen({ id, frame }: { id: ScreenId; frame: number }) {
  const page = PAGES[id];
  const scroll = scrollOf(id, frame);
  return (
    <div
      style={{
        position: "absolute",
        top: NAV,
        left: SIDE,
        width: STAGE.width - SIDE,
        height: STAGE.height - NAV,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile(page.src)}
        style={{
          position: "absolute",
          left: -SIDE,
          top: -(NAV + scroll),
          width: page.width,
          height: page.height,
          maxWidth: "none",
        }}
      />
    </div>
  );
}

function Chrome() {
  const img = (offsetX: number) => (
    <Img
      src={staticFile(CHROME_SRC)}
      style={{
        position: "absolute",
        left: -offsetX,
        top: 0,
        width: CHROME_SIZE.width,
        height: CHROME_SIZE.height,
        maxWidth: "none",
      }}
    />
  );

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: SIDE,
          height: STAGE.height,
          overflow: "hidden",
        }}
      >
        {img(0)}
      </div>
      <div
        style={{
          position: "absolute",
          left: SIDE,
          top: 0,
          width: STAGE.width - SIDE,
          height: NAV,
          overflow: "hidden",
        }}
      >
        {img(SIDE)}
      </div>
    </>
  );
}

/** Create a Kafka cluster, then topic, connection details, and Topics & Users. */
export function KafkaLoop() {
  const frame = useCurrentFrame();
  const cursor = cursorAt(frame);
  const pressed = pressAmount(frame, CLICKS);
  const fade = interpolate(frame, [0, 8, F.fadeOutStart, DURATION - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#ffffff", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: STAGE.width,
            height: STAGE.height,
            transformOrigin: "0 0",
            transform: `scale(${SCALE})`,
            background: "#f1f1f1",
          }}
        >
          {BEATS.map((beat) => {
            const opacity = screenOpacity(frame, beat.enter, beat.exit);
            if (opacity < 0.01) return null;
            return (
              <div key={beat.id} style={{ position: "absolute", inset: 0, opacity }}>
                <Screen id={beat.id} frame={frame} />
              </div>
            );
          })}
          <Chrome />
        </div>
        <ClickRipple x={cursor.x} y={cursor.y} frame={frame} clicks={CLICKS} />
        <Cursor x={cursor.x} y={cursor.y} pressed={pressed} />
      </div>
    </AbsoluteFill>
  );
}
