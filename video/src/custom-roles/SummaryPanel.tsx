import { Img, staticFile, useCurrentFrame } from "remotion";
import { Button, RollingValue, Text, flashAmount } from "./ui";
import { DO, F } from "./timeline";

const READ_AT = F.clickCreate + 8;
const CREATE_AT = F.clickCreate + 2;
const UPDATE_AT = F.clickUpdate + 2;
const REQ_READ_AT = F.modalOut + 26;
const REQ_UPDATE_AT = F.modalOut + 34;
const REQ_OTHER_AT = F.modalOut + 42;

type Step = { at: number; value: string; meta: string[] };

const ROWS: { label: string; height: number; steps: Step[] }[] = [
  {
    label: "Create access",
    height: 64,
    steps: [
      { at: 0, value: "1", meta: ["droplet"] },
      { at: CREATE_AT, value: "2", meta: ["projects / droplet"] },
    ],
  },
  {
    label: "Read access",
    height: 82,
    steps: [
      { at: 0, value: "4", meta: ["team settings / droplet /", "databases / load balancer"] },
      { at: READ_AT, value: "5", meta: ["projects / team settings / droplet /", "databases / load balancer"] },
      { at: REQ_READ_AT, value: "6", meta: ["projects / team settings / droplet /", "databases / load balancer / regions"] },
    ],
  },
  {
    label: "Update access",
    height: 64,
    steps: [
      { at: 0, value: "2", meta: ["team settings / droplet"] },
      { at: UPDATE_AT, value: "3", meta: ["projects / team settings / droplet"] },
      { at: REQ_UPDATE_AT, value: "4", meta: ["projects / team settings / droplet / regions"] },
    ],
  },
  {
    label: "Delete access",
    height: 64,
    steps: [{ at: 0, value: "1", meta: ["droplet"] }],
  },
  {
    label: "Other access",
    height: 82,
    steps: [
      { at: 0, value: "2", meta: ["kubernetes (1): access cluster", "team settings (1): history"] },
      {
        at: REQ_OTHER_AT,
        value: "3",
        meta: ["kubernetes (1): access cluster", "team settings (1): history · vpc (1): assign"],
      },
    ],
  },
];

const TOTAL_STEPS = [
  { at: 0, value: "10" },
  { at: CREATE_AT, value: "11" },
  { at: READ_AT, value: "12" },
  { at: UPDATE_AT, value: "13" },
  { at: REQ_READ_AT, value: "14" },
  { at: REQ_UPDATE_AT, value: "15" },
  { at: REQ_OTHER_AT, value: "16" },
];

function SummaryRow({ label, height, steps }: (typeof ROWS)[number]) {
  const frame = useCurrentFrame();
  let current = steps[0];
  for (const step of steps) if (frame >= step.at) current = step;
  const flash = flashAmount(
    frame,
    steps.slice(1).map((s) => s.at),
  );

  return (
    <div
      style={{
        height,
        boxSizing: "border-box",
        borderTop: `1px solid ${DO.greyLight}`,
        padding: "12px 10px 0",
        margin: "0 -10px",
        borderRadius: 4,
        background: flash > 0 ? `rgba(0, 97, 235, ${0.09 * flash})` : "transparent",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Text weight={600}>{label}</Text>
        <Text color={DO.greyDark}>
          <RollingValue
            steps={steps.map((s) => ({ at: s.at, value: s.value }))}
            suffix={(value) => (value === "1" ? " permission" : " permissions")}
          />
        </Text>
      </div>
      {current.meta.map((line) => (
        <div key={line} style={{ marginTop: -2 }}>
          <Text size={14} color={DO.greyDark}>
            {line}
          </Text>
        </div>
      ))}
    </div>
  );
}

export function SummaryPanel() {
  const frame = useCurrentFrame();
  const totalFlash = flashAmount(
    frame,
    TOTAL_STEPS.slice(1).map((s) => s.at),
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 880,
        top: 96,
        width: 420,
        height: 652,
        boxSizing: "border-box",
        background: DO.white,
        border: `1px solid ${DO.grey}`,
        borderRadius: 3,
        padding: 24,
      }}
    >
      <Text size={18} weight={600} color="#000">
        Summary
      </Text>
      <div
        style={{
          marginTop: 12,
          display: "flex",
          width: 274,
          height: 38,
          border: `1px solid ${DO.greyDark}`,
          borderRadius: 3,
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: 137,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            background: DO.blueTint,
            outline: `1px solid ${DO.blue}`,
          }}
        >
          <Text size={14} weight={600} color={DO.blue}>
            By permission
          </Text>
          <Img src={staticFile("icons/checkmark-16.svg")} style={{ width: 14, height: 14, filter: "invert(28%) sepia(98%) saturate(3000%) hue-rotate(210deg)" }} />
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Text size={14} weight={600}>
            By resource type
          </Text>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        {ROWS.map((row) => (
          <SummaryRow key={row.label} {...row} />
        ))}
      </div>
      <div
        style={{
          borderTop: `1px solid ${DO.greyLight}`,
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text weight={600}>Total permissions</Text>
        <Text
          size={18}
          weight={700}
          style={{
            textShadow: totalFlash > 0 ? `0 0 ${12 * totalFlash}px rgba(0, 97, 235, ${0.5 * totalFlash})` : undefined,
            color: totalFlash > 0.3 ? DO.blue : DO.ink,
          }}
        >
          <RollingValue steps={TOTAL_STEPS} suffix=" permissions" />
        </Text>
      </div>
      <Button pressedAt={F.clickContinue} style={{ marginTop: 10, height: 48, boxSizing: "border-box" }}>
        Continue
      </Button>
      <div style={{ marginTop: 14, display: "flex", gap: 10, alignItems: "flex-start" }}>
        <div style={{ position: "relative", width: 18, height: 18, marginTop: 3, flexShrink: 0 }}>
          <Img src={staticFile("icons/info-ellipse.svg")} style={{ width: 18, height: 18 }} />
          <div style={{ position: "absolute", left: 8, top: 7, width: 2, height: 6, background: DO.white }} />
          <div style={{ position: "absolute", left: 8, top: 4, width: 2, height: 2, background: DO.white }} />
        </div>
        <Text size={14} color={DO.greyDark}>
          Selected permissions also apply to personal access tokens of assigned team members.
        </Text>
      </div>
    </div>
  );
}
