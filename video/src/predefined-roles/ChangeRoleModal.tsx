import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { DO } from "../custom-roles/timeline";
import { Text } from "../custom-roles/ui";
import { progress } from "../shared/keyframes";
import { F, MODAL } from "./timeline";

const ROLES = [
  { name: "Owner", description: "Full access to shared resources, billing information, and team settings." },
  { name: "Member", description: "Full access to shared resources. Cannot access billing information or team settings." },
  { name: "Modifier", description: "Create, read, and update access to shared resources. Cannot delete resources." },
  { name: "Biller", description: "Full access to billing information. Cannot access shared resources or team settings." },
  {
    name: "Billing Viewer",
    description: "Read-Only access to limited billing information. Cannot access shared resources or team settings.",
  },
  {
    name: "Resource Viewer",
    description:
      "Read-Only access to shared resources. Cannot create, update, or delete resources. Cannot access billing information or team settings.",
  },
] as const;

/** Mix two hex colours; t = 0 → a, t = 1 → b. */
function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`;
}

function RoleOption({ name, description, selected }: { name: string; description: string; selected: number }) {
  const frame = useCurrentFrame();
  const dot = interpolate(selected, [0, 1], [0, 1]);
  const press =
    name === "Modifier"
      ? interpolate(frame, [F.clickModifier - 2, F.clickModifier, F.clickModifier + 8], [0, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  return (
    <div
      style={{
        boxSizing: "border-box",
        width: 548,
        padding: "8px 16px",
        borderRadius: 3,
        border: `1px solid ${mix(DO.greyDark, DO.blue, selected)}`,
        background: mix(DO.white, DO.blueTint, selected),
        display: "flex",
        alignItems: "center",
        gap: 14,
        transform: `scale(${1 - press * 0.012})`,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 16,
          height: 16,
          flexShrink: 0,
          marginBottom: 20,
          boxSizing: "border-box",
          borderRadius: 8,
          border: `${1 + selected}px solid ${mix(DO.greyDark, DO.blue, selected)}`,
          background: DO.white,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 8,
            height: 8,
            borderRadius: 4,
            background: DO.blue,
            transform: `translate(-50%, -50%) scale(${dot})`,
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: 486 }}>
        <Text weight={600} color={mix(DO.ink, DO.blue, selected)}>
          {name}
        </Text>
        <Text size={14} color={mix(DO.greyDark, DO.blue, selected)} style={{ letterSpacing: -0.2 }}>
          {description}
        </Text>
      </div>
    </div>
  );
}

/** Figma 141:5482 — Change Role modal. Member starts selected; Modifier gets picked. */
export function ChangeRoleModal() {
  const frame = useCurrentFrame();
  const open = progress(frame, F.modalOpen, 10);
  const close = progress(frame, F.modalClose, 9);
  const visible = open * (1 - close);
  if (visible <= 0) return null;

  const switched = progress(frame, F.clickModifier, 8);
  const confirmPress = interpolate(frame, [F.clickConfirm - 2, F.clickConfirm, F.clickConfirm + 10], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(3, 27, 78, ${0.42 * visible})` }} />
      <div
        style={{
          position: "absolute",
          left: MODAL.left,
          top: MODAL.top,
          width: MODAL.width,
          boxSizing: "border-box",
          padding: 24,
          background: DO.white,
          borderRadius: 3,
          boxShadow: "0 19px 38px rgba(3, 27, 78, 0.16), 0 12px 15px rgba(0, 51, 17, 0.1)",
          opacity: visible,
          transform: `translateY(${(1 - open) * 16 + close * 8}px) scale(${0.97 + 0.03 * open - 0.02 * close})`,
          transformOrigin: "50% 40%",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Text size={24} weight={600} style={{ lineHeight: 1.25 }}>
            Change Role
          </Text>
          <Img src={staticFile("icons/close-32.svg")} style={{ width: 32, height: 32, marginTop: -4, marginRight: -11 }} />
        </div>
        <div style={{ marginTop: 18 }}>
          <Text size={14} weight={600} style={{ display: "block" }}>
            Role
          </Text>
          <Text size={14} color={DO.greyDark} style={{ display: "block", marginTop: -3 }}>
            Roles determine a user’s level of access to a team’s shared resources, billing information, and settings.{" "}
            <span style={{ color: DO.blue, fontWeight: 600, textDecoration: "underline" }}>Learn more ↗</span>
          </Text>
        </div>
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 16 }}>
          {ROLES.map((role) => (
            <RoleOption
              key={role.name}
              name={role.name}
              description={role.description}
              selected={role.name === "Member" ? 1 - switched : role.name === "Modifier" ? switched : 0}
            />
          ))}
        </div>
        <div style={{ marginTop: 40, display: "flex", justifyContent: "flex-end", gap: 16 }}>
          <div style={{ width: 84, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Text weight={600} color={DO.blue}>
              Cancel
            </Text>
          </div>
          <div
            style={{
              width: 123,
              height: 47,
              borderRadius: 3,
              background: confirmPress > 0 ? mix(DO.blue, "#003F99", confirmPress) : DO.blue,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${1 - confirmPress * 0.04})`,
            }}
          >
            <Text weight={600} color={DO.white}>
              Change Role
            </Text>
          </div>
        </div>
      </div>
    </>
  );
}
