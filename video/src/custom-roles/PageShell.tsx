import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Text } from "./ui";
import { DO, F, LAYOUT, PAGE, ROLE_DESCRIPTION, ROLE_NAME } from "./timeline";

/** Figma export of "Templates/Page with full navigation" (2912:18321) at 2x, 1286 × 3213 page px. */
const CHROME_SRC = staticFile("do-chrome@2x.png");
const CHROME_SIZE = { width: 1286, height: 3213 };
const SIDEBAR_WIDTH = 200;
const TOPBAR_HEIGHT = 72;

/** Real DigitalOcean sidebar + top bar, cropped from the Figma template render. */
export function PageChrome() {
  const chromeImg = (offsetX: number) => (
    <Img
      src={CHROME_SRC}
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
          width: SIDEBAR_WIDTH,
          height: PAGE.height,
          overflow: "hidden",
        }}
      >
        {chromeImg(0)}
      </div>
      <div
        style={{
          position: "absolute",
          left: SIDEBAR_WIDTH,
          top: 0,
          width: PAGE.width - SIDEBAR_WIDTH,
          height: TOPBAR_HEIGHT,
          overflow: "hidden",
        }}
      >
        {chromeImg(SIDEBAR_WIDTH)}
      </div>
    </>
  );
}

function StepLabel({
  number,
  label,
  active = false,
  optional = false,
  width,
}: {
  number: number;
  label: string;
  active?: boolean;
  optional?: boolean;
  width: number;
}) {
  return (
    <div style={{ position: "relative", width, height: 48, flexShrink: 0 }}>
      <div
        style={{
          position: "absolute",
          left: 8,
          top: 8,
          width: 32,
          height: 32,
          boxSizing: "border-box",
          borderRadius: 16,
          border: active ? `2px solid ${DO.blue}` : `1px solid ${DO.greyLight}`,
          background: DO.white,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text size={14} weight={600} color={active ? DO.blue : DO.greyDark} style={{ lineHeight: 1 }}>
          {number}
        </Text>
      </div>
      <div
        style={{
          position: "absolute",
          left: 54,
          top: 24,
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          whiteSpace: "nowrap",
        }}
      >
        <Text weight={600} color={active ? DO.ink : DO.greyDark}>
          {label}
        </Text>
        {optional && (
          <Text size={14} color={DO.grey} style={{ marginTop: -2 }}>
            (optional)
          </Text>
        )}
      </div>
    </div>
  );
}

/** Figma 2912:18446 — step 1 "Create new role" is the active step. */
function Stepper() {
  return (
    <div style={{ position: "absolute", left: LAYOUT.contentLeft, top: 224 }}>
      <Text size={14} weight={600} style={{ letterSpacing: 1, textTransform: "uppercase" }}>
        Steps
      </Text>
      <div style={{ display: "flex", gap: 8, marginTop: 0 }}>
        <StepLabel number={1} label="Create new role" active width={167} />
        <StepLabel number={2} label="Related permissions" optional width={204} />
        <StepLabel number={3} label="Assign role" optional width={187} />
      </div>
    </div>
  );
}

function TypedInput({
  label,
  helper,
  value,
  placeholder,
  focusAt,
  blurAt,
  typeStart,
  framesPerChar,
}: {
  label: string;
  helper: string;
  value: string;
  placeholder: string;
  focusAt: number;
  blurAt: number;
  typeStart: number;
  framesPerChar: number;
}) {
  const frame = useCurrentFrame();
  const chars = Math.max(0, Math.min(value.length, Math.floor((frame - typeStart) / framesPerChar) + 1));
  const typed = frame >= typeStart ? value.slice(0, chars) : "";
  const focused = frame >= focusAt && frame < blurAt;
  const focusRing = interpolate(frame, [focusAt, focusAt + 6, blurAt - 4, blurAt], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const caretVisible = focused && Math.floor((frame - focusAt) / 8) % 2 === 0;
  const typing = frame >= typeStart && chars < value.length;

  return (
    <div style={{ width: 495 }}>
      <div style={{ display: "flex", gap: 2 }}>
        <Text size={14} weight={600}>
          {label}
        </Text>
        <Text size={14} weight={600} color={DO.blue}>
          *
        </Text>
      </div>
      <Text size={14} color={DO.greyDark} style={{ display: "block" }}>
        {helper}
      </Text>
      <div
        style={{
          marginTop: 8,
          height: 48,
          boxSizing: "border-box",
          borderRadius: 3,
          border: `1px solid ${focusRing > 0.5 ? DO.blue : DO.greyDark}`,
          boxShadow: focusRing > 0 ? `0 0 0 ${3 * focusRing}px rgba(0, 97, 235, 0.18)` : undefined,
          background: DO.white,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
        }}
      >
        {typed ? <Text>{typed}</Text> : !focused && <Text color={DO.grey}>{placeholder}</Text>}
        {(caretVisible || typing) && (
          <div style={{ width: 1.5, height: 20, background: DO.ink, marginLeft: 1 }} />
        )}
      </div>
    </div>
  );
}

/** Figma 2927:37655 — "Configure your custom role". */
function ConfigureSection() {
  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.contentLeft,
        top: 323,
        width: 495,
        paddingBottom: 32,
        borderBottom: `1px solid ${DO.greyLight}`,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Text size={24} weight={600} style={{ lineHeight: 1.25 }}>
          Configure your custom role
        </Text>
        <Text>You can change the custom role’s name and description at any time.</Text>
      </div>
      <TypedInput
        label="Role name"
        helper="Can only contain alphanumeric characters and dashes."
        value={ROLE_NAME}
        placeholder="Enter a role name"
        focusAt={F.clickName}
        blurAt={F.clickDescription}
        typeStart={F.typeNameStart}
        framesPerChar={2}
      />
      <TypedInput
        label="Role description"
        helper="Team members will be able to see this description."
        value={ROLE_DESCRIPTION}
        placeholder="Describe what this role is for"
        focusAt={F.clickDescription}
        blurAt={F.scrollStart}
        typeStart={F.typeDescriptionStart}
        framesPerChar={1}
      />
    </div>
  );
}

export function PageHeader() {
  return (
    <>
      <div style={{ position: "absolute", left: LAYOUT.contentLeft, top: 112 }}>
        <Text size={14} weight={600} color={DO.blue}>
          ← Back to Settings
        </Text>
      </div>
      <div style={{ position: "absolute", left: LAYOUT.contentLeft, top: 140 }}>
        <Text size={32} weight={600} style={{ lineHeight: 1.25 }}>
          Create custom role
        </Text>
      </div>
      <Stepper />
      <ConfigureSection />
    </>
  );
}
