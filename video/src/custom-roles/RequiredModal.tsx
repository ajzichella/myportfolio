import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Button, Text } from "./ui";
import { DO, F, LAYOUT } from "./timeline";

const REQUIRED = [
  { name: "VPC:assign", description: "Assign resources to VPCs", requiredBy: "projects: create" },
  { name: "Regions:read", description: "View regions", requiredBy: "projects: create" },
  { name: "Regions:update", description: "Modify regions", requiredBy: "projects: update" },
];

const border = `2px solid ${DO.greyLight}`;

export function RequiredModal() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < F.modalIn - 1 || frame > F.modalOut + 14) return null;

  const enter = spring({ frame: frame - F.modalIn, fps, config: { damping: 16, stiffness: 160 } });
  const exit = interpolate(frame, [F.modalOut, F.modalOut + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const visible = enter * (1 - exit);
  const tooltip = interpolate(
    frame,
    [F.hoverRequiredBy, F.hoverRequiredBy + 6, F.hoverRequiredBy + 30, F.hoverRequiredBy + 36],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(3, 27, 78, ${0.42 * visible})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: LAYOUT.requiredModal.left,
          top: LAYOUT.requiredModal.top,
          width: LAYOUT.requiredModal.width,
          boxSizing: "border-box",
          padding: 24,
          background: DO.white,
          borderRadius: 3,
          boxShadow: "0 19px 38px rgba(3, 27, 78, 0.16), 0 12px 15px rgba(0, 51, 17, 0.1)",
          opacity: visible,
          transform: `translateY(${(1 - enter) * 28 + exit * 16}px) scale(${0.94 + 0.06 * enter - exit * 0.03})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", height: 32 }}>
          <Text size={24} weight={600} style={{ flex: 1, lineHeight: 1.25 }}>
            Required Permissions
          </Text>
          <Img src={staticFile("icons/close-32.svg")} style={{ width: 32, height: 32 }} />
        </div>
        <div style={{ marginTop: 32 }}>
          <Text>
            The following permissions are required to make the current selections functional and
            prevent failure due to permissions.
          </Text>
        </div>
        <div style={{ marginTop: 24 }}>
          <div
            style={{
              height: 44,
              boxSizing: "border-box",
              background: DO.greyLightest,
              border,
              borderRadius: "3px 3px 0 0",
              padding: "0 12px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Text weight={600}>3 required permissions</Text>
          </div>
          {REQUIRED.map((row, index) => {
            const rowIn = spring({
              frame: frame - (F.modalIn + 10 + index * 6),
              fps,
              config: { damping: 18, stiffness: 180 },
            });
            const hovered = index === 0 && tooltip > 0;
            return (
              <div
                key={row.name}
                style={{
                  position: "relative",
                  zIndex: hovered ? 2 : 1,
                  height: 50,
                  boxSizing: "border-box",
                  borderLeft: border,
                  borderRight: border,
                  borderBottom: border,
                  padding: "0 16px 0 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: rowIn,
                  transform: `translateX(${(1 - rowIn) * 18}px)`,
                }}
              >
                <Text color={DO.greyDark}>{row.name}</Text>
                <span
                  style={{
                    position: "relative",
                    fontSize: 14,
                    color: DO.blue,
                    borderBottom: `2px dashed ${DO.blue}`,
                    lineHeight: 1.2,
                    background: hovered ? `rgba(0, 97, 235, ${0.08 * tooltip})` : undefined,
                  }}
                >
                  Required by
                  {hovered && (
                    <span
                      style={{
                        position: "absolute",
                        left: "calc(100% + 12px)",
                        top: "50%",
                        transform: `translate(${(1 - tooltip) * -6}px, -50%)`,
                        opacity: tooltip,
                        whiteSpace: "nowrap",
                        background: DO.ink,
                        color: DO.white,
                        fontSize: 13,
                        fontWeight: 600,
                        padding: "6px 10px",
                        borderRadius: 4,
                        boxShadow: "0 6px 16px rgba(3, 27, 78, 0.25)",
                      }}
                    >
                      {row.requiredBy}
                    </span>
                  )}
                </span>
                <Text color={DO.grey} style={{ flex: 1, textAlign: "right" }}>
                  {row.description}
                </Text>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end", gap: 16, height: 47 }}>
          <Button pressedAt={-100} variant="text">
            Cancel
          </Button>
          <Button pressedAt={F.clickAdd} style={{ width: 280, boxSizing: "border-box" }}>
            Add permissions and continue
          </Button>
        </div>
      </div>
    </>
  );
}
