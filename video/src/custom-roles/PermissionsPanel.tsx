import { Img, staticFile, useCurrentFrame } from "remotion";
import { Checkbox, RollingValue, Text, flashAmount } from "./ui";
import { DO, F } from "./timeline";

const ROW_H = 48;
const HEADER_H = 40;
const WIDTH = 560;

const border = `2px solid ${DO.greyLight}`;

function GroupHeader({
  label,
  count,
  checkedAt,
  collapsed = false,
}: {
  label: string;
  count: React.ReactNode;
  checkedAt: number | null;
  collapsed?: boolean;
}) {
  return (
    <div
      style={{
        height: HEADER_H,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "0 12px",
        background: DO.greyLightest,
        border,
        borderRadius: collapsed ? 3 : "3px 3px 0 0",
      }}
    >
      <Checkbox checkedAt={checkedAt} />
      <Text weight={600} style={{ flex: 1 }}>
        {label}
      </Text>
      <Text size={14} weight={600}>
        {count}
      </Text>
      <div style={{ position: "relative", width: 16, height: 16 }}>
        <Img src={staticFile("icons/expand-control.svg")} style={{ position: "absolute", inset: 0, width: 16, height: 16 }} />
        {collapsed && (
          <Img
            src={staticFile("icons/expand-control.svg")}
            style={{
              position: "absolute",
              inset: 0,
              width: 16,
              height: 16,
              clipPath: "inset(45.5% 15% 45.5% 15%)",
              transform: "rotate(90deg)",
            }}
          />
        )}
      </div>
    </div>
  );
}

function PermissionRow({
  name,
  description,
  checkedAt,
  faded,
  highlightAt,
}: {
  name: string;
  description: string;
  checkedAt: number | null;
  faded?: boolean;
  highlightAt?: number;
}) {
  const frame = useCurrentFrame();
  const flash = highlightAt != null ? flashAmount(frame, [highlightAt]) : 0;
  return (
    <div
      style={{
        height: ROW_H,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "0 16px 0 36px",
        background: flash > 0 ? `rgba(0, 97, 235, ${0.07 * flash})` : DO.white,
        borderLeft: border,
        borderRight: border,
        borderBottom: border,
      }}
    >
      <Checkbox checkedAt={checkedAt} faded={faded} />
      <Text style={{ width: 140 }}>{name}</Text>
      <Text color={DO.grey} style={{ flex: 1, textAlign: "right" }}>
        {description}
      </Text>
    </div>
  );
}

export function PermissionsPanel() {
  return (
    <div style={{ position: "absolute", left: 260, top: 250, width: WIDTH }}>
      <Text size={22} weight={600}>
        Granular permissions
      </Text>
      <div style={{ marginTop: 6, width: 520 }}>
        <Text color={DO.greyDark}>
          Select granular permissions to define roles that can be assigned to team members.
        </Text>
      </div>
      <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ position: "relative", width: 18, height: 18 }}>
          <Img src={staticFile("icons/info-ellipse.svg")} style={{ width: 18, height: 18 }} />
          <div style={{ position: "absolute", left: 8, top: 7, width: 2, height: 6, background: DO.white }} />
          <div style={{ position: "absolute", left: 8, top: 4, width: 2, height: 2, background: DO.white }} />
        </div>
        <Text size={14} color={DO.greyDark}>
          Read permissions are required within the same resource type
        </Text>
      </div>
      <div
        style={{
          marginTop: 14,
          height: 40,
          border: `1px solid ${DO.grey}`,
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          padding: "0 12px",
          boxSizing: "border-box",
          background: DO.white,
        }}
      >
        <Text size={15} color={DO.grey}>
          Search by resource type
        </Text>
      </div>

      <div style={{ position: "absolute", top: 190, width: WIDTH }}>
        <GroupHeader
          label="Projects"
          checkedAt={F.clickCreate + 1}
          count={
            <RollingValue
              steps={[
                { at: 0, value: "0" },
                { at: F.clickCreate + 2, value: "2" },
                { at: F.clickUpdate + 2, value: "3" },
              ]}
              suffix=" / 4"
            />
          }
        />
        <PermissionRow name="create" description="Create Projects" checkedAt={F.clickCreate} />
        <PermissionRow
          name="read"
          description="View Projects"
          checkedAt={F.clickCreate + 6}
          faded
          highlightAt={F.clickCreate + 6}
        />
        <PermissionRow name="update" description="Modify existing projects" checkedAt={F.clickUpdate} />
        <PermissionRow name="delete" description="Delete Projects" checkedAt={null} />
        <div style={{ height: 16 }} />
        <GroupHeader label="Droplet" checkedAt={0} count="4 / 4" collapsed />
        <div style={{ height: 8 }} />
        <GroupHeader label="Firewall" checkedAt={null} count="0 / 4" collapsed />
        <div style={{ height: 8 }} />
        <GroupHeader label="Kubernetes" checkedAt={0} count="1 / 3" collapsed />
      </div>
    </div>
  );
}
