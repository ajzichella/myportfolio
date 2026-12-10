import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Text } from "./ui";
import { DO, F, PAGE } from "./timeline";

const NAV_ITEMS = ["project-name", "project-name", "project-name", "project-name"];
const NAV_SWATCHES = ["#2ad4ff", "#5c7cff", "#15cd72", "#ff9f40"];

function SideNav() {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 220,
        height: PAGE.height,
        background: DO.nav,
        padding: "22px 20px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ width: 28, height: 28, borderRadius: 14, background: DO.blue }} />
      <div style={{ marginTop: 30 }}>
        <Text size={12} weight={600} color="rgba(255,255,255,0.5)" style={{ letterSpacing: 1 }}>
          PROJECTS
        </Text>
      </div>
      {NAV_ITEMS.map((item, index) => (
        <div key={index} style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 16, height: 16, borderRadius: 3, background: NAV_SWATCHES[index] }} />
          <Text size={14} color="rgba(255,255,255,0.82)">
            {item}
          </Text>
        </div>
      ))}
      <div style={{ marginTop: 30 }}>
        <Text size={12} weight={600} color="rgba(255,255,255,0.5)" style={{ letterSpacing: 1 }}>
          MANAGE
        </Text>
      </div>
      <div
        style={{
          marginTop: 10,
          marginLeft: -10,
          padding: "4px 10px",
          borderRadius: 4,
          background: "rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Text size={14} weight={600} color={DO.white}>
          Settings
        </Text>
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: DO.ink,
            background: DO.white,
            borderRadius: 3,
            padding: "1px 5px",
          }}
        >
          NEW
        </span>
      </div>
      {["Billing", "API"].map((item) => (
        <div key={item} style={{ marginTop: 8 }}>
          <Text size={14} color="rgba(255,255,255,0.82)">
            {item}
          </Text>
        </div>
      ))}
    </div>
  );
}

function TopBar() {
  return (
    <div
      style={{
        position: "absolute",
        left: 220,
        top: 0,
        right: 0,
        height: 64,
        borderBottom: `1px solid ${DO.greyLight}`,
        display: "flex",
        alignItems: "center",
        padding: "0 32px",
        gap: 16,
        background: DO.white,
      }}
    >
      <div
        style={{
          width: 420,
          height: 38,
          borderRadius: 3,
          border: `1px solid ${DO.greyLight}`,
          display: "flex",
          alignItems: "center",
          padding: "0 12px",
          boxSizing: "border-box",
        }}
      >
        <Text size={14} color={DO.grey}>
          Search by name or IP address (Cmd + B)
        </Text>
      </div>
      <div style={{ flex: 1 }} />
      <div
        style={{
          background: DO.green,
          color: DO.white,
          fontWeight: 600,
          fontSize: 14,
          padding: "8px 14px",
          borderRadius: 3,
        }}
      >
        Create
      </div>
      <div style={{ textAlign: "right", lineHeight: 1.2 }}>
        <div>
          <Text size={14} weight={600}>
            Team Name
          </Text>
        </div>
        <Text size={12} color={DO.greyDark}>
          Balance: $1,234.56
        </Text>
      </div>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 16,
          background: "#d9c4ff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 12,
          fontWeight: 700,
          color: "#4b2a99",
        }}
      >
        TN
      </div>
    </div>
  );
}

function StepCircle({
  number,
  state,
  progress,
}: {
  number: number;
  state: "done" | "active" | "idle";
  progress: number;
}) {
  const done = state === "done";
  const active = state === "active";
  return (
    <div
      style={{
        width: 28,
        height: 28,
        borderRadius: 14,
        boxSizing: "border-box",
        border: `2px solid ${done ? DO.green : active ? DO.blue : DO.greyLight}`,
        background: done ? DO.green : DO.white,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${0.85 + 0.15 * progress})`,
      }}
    >
      {done ? (
        <Img src={staticFile("icons/checkmark-16.svg")} style={{ width: 16, height: 16 }} />
      ) : (
        <Text size={13} weight={700} color={active ? DO.blue : DO.grey}>
          {number}
        </Text>
      )}
    </div>
  );
}

function Stepper() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const advanced = frame >= F.stepAdvance;
  const pop = spring({ frame: frame - F.stepAdvance, fps, config: { damping: 11, stiffness: 200 } });
  const fill = interpolate(frame, [F.stepAdvance, F.stepAdvance + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const steps = [
    { label: "Create new role", state: "done" as const, progress: 1 },
    {
      label: "Related permissions",
      state: advanced ? ("done" as const) : ("active" as const),
      progress: advanced ? pop : 1,
    },
    {
      label: "Assign role",
      state: advanced ? ("active" as const) : ("idle" as const),
      progress: advanced ? pop : 1,
    },
  ];

  return (
    <div style={{ position: "absolute", left: 260, top: 184, display: "flex", alignItems: "center" }}>
      {steps.map((step, index) => (
        <div key={step.label} style={{ display: "flex", alignItems: "center" }}>
          <StepCircle number={index + 1} state={step.state} progress={step.progress} />
          <div style={{ marginLeft: 10 }}>
            <Text
              size={15}
              weight={step.state === "idle" ? 400 : 600}
              color={step.state === "idle" ? DO.grey : DO.ink}
            >
              {step.label}
            </Text>
          </div>
          {index < steps.length - 1 && (
            <div
              style={{
                position: "relative",
                width: 44,
                height: 2,
                margin: "0 14px",
                background: DO.greyLight,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: DO.green,
                  transform: `scaleX(${index === 0 ? 1 : fill})`,
                  transformOrigin: "left",
                }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function PageShell() {
  return (
    <>
      <SideNav />
      <TopBar />
      <div style={{ position: "absolute", left: 260, top: 92 }}>
        <Text size={14} weight={600} color={DO.blue}>
          ← Back to Settings
        </Text>
      </div>
      <div style={{ position: "absolute", left: 260, top: 120 }}>
        <Text size={32} weight={600} style={{ lineHeight: 1.25 }}>
          Create custom role
        </Text>
      </div>
      <Stepper />
    </>
  );
}
