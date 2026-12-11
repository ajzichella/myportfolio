import type { CSSProperties, ReactNode } from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadLato } from "@remotion/google-fonts/Lato";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { pressAmount } from "../shared/Cursor";
import { F, SLACK, slackView } from "./timeline";

const { fontFamily: lato } = loadLato("normal", { weights: ["400", "700", "900"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["400"], subsets: ["latin"] });

const S = {
  aubergine: "#3F0E40",
  topBar: "#350D36",
  active: "#1164A3",
  sidebarText: "#CFC3CF",
  ink: "#1D1C1D",
  muted: "#616061",
  border: "#DDDDDD",
  codeBg: "#F8F8F8",
  codeBorder: "#E2E2E2",
  red: "#E01E5A",
} as const;

/** Subset of the Figma "Payload example" webhook body (2032:34954). */
const PAYLOAD = [
  "{",
  '  "event_started": "01/25/2023, 19:01:07 UTC (2023-01-25T21:01:07Z)",',
  '  "event_type": "Blackhole",',
  '  "event_description": "All traffic temporarily blocked",',
  '  "target_resource_link": "https://cloud.digitalocean.com/droplets/123",',
  '  "target_resource_type": "droplet",',
  '  "target_resource_id": "123",',
  '  "target_ip": "203.103.113.25",',
  '  "attack_packets_per_second": "1000",',
  '  "attack_gigabits_per_second": "3000"',
  "}",
];

function Abs({ style, children }: { style: CSSProperties; children?: ReactNode }) {
  return <div style={{ position: "absolute", ...style }}>{children}</div>;
}

/** DO logo cropped from the chrome export, on its navy background. */
function DOAvatar({ size }: { size: number }) {
  const k = size / 48;
  return (
    <div style={{ position: "relative", width: size, height: size, borderRadius: 6, overflow: "hidden", background: "#031B4E", flexShrink: 0 }}>
      <Img
        src={staticFile("do-chrome@2x.png")}
        style={{ position: "absolute", left: -14 * k, top: -14 * k, width: 1286 * k, maxWidth: "none" }}
      />
    </div>
  );
}

function Channel({ name, active = false, bold = false }: { name: string; active?: boolean; bold?: boolean }) {
  return (
    <div
      style={{
        height: 28,
        margin: "0 8px",
        padding: "0 10px",
        borderRadius: 6,
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: active ? S.active : undefined,
        color: active || bold ? "#FFFFFF" : S.sidebarText,
        fontWeight: active || bold ? 700 : 400,
        fontSize: 15,
      }}
    >
      <span style={{ width: 14, textAlign: "center", opacity: 0.85 }}>#</span>
      {name}
    </div>
  );
}

function Sidebar() {
  return (
    <Abs style={{ left: 0, top: SLACK.topBar, width: SLACK.sidebar, bottom: 0, background: S.aubergine }}>
      <Abs style={{ left: 18, top: 16, color: "#FFFFFF", fontWeight: 900, fontSize: 18 }}>Acme Inc</Abs>
      <Abs style={{ left: 0, right: 0, top: 56, height: 1, background: "rgba(255,255,255,0.14)" }} />
      <Abs style={{ left: 18, top: 72, color: S.sidebarText, fontSize: 14 }}>Channels</Abs>
      <Abs style={{ left: 0, right: 0, top: 98, display: "flex", flexDirection: "column", gap: 2 }}>
        <Channel name="general" />
        <Channel name="deploys" />
        <Channel name="urgent-ddos-alerts" active />
        <Channel name="infra" bold />
        <Channel name="random" />
      </Abs>
      <Abs style={{ left: 18, top: 268, color: S.sidebarText, fontSize: 14 }}>Apps</Abs>
      <Abs style={{ left: 18, top: 294, display: "flex", alignItems: "center", gap: 10, color: S.sidebarText, fontSize: 15 }}>
        <DOAvatar size={20} />
        DigitalOcean
      </Abs>
    </Abs>
  );
}

function AlertBadge() {
  return (
    <div
      style={{
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: S.red,
        color: "#FFFFFF",
        fontWeight: 900,
        fontSize: 13,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      !
    </div>
  );
}

function MessageHeader({ time }: { time: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 8, height: 22 }}>
      <span style={{ fontWeight: 900, fontSize: 15, color: S.ink }}>DigitalOcean</span>
      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          color: S.muted,
          background: "rgba(29,28,29,0.08)",
          borderRadius: 3,
          padding: "1px 4px",
          letterSpacing: 0.3,
        }}
      >
        APP
      </span>
      <span style={{ fontSize: 12, color: S.muted }}>{time}</span>
    </div>
  );
}

function AlertMessage() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const arrive = spring({ frame: frame - F.messageIn, fps, config: { damping: 16, stiffness: 160 } });
  if (frame < F.messageIn) return null;
  const highlight = interpolate(frame, [F.messageIn, F.messageIn + 30, F.messageIn + 60], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hover = interpolate(frame, [F.clickViewLogs - 10, F.clickViewLogs - 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const press = pressAmount(frame, [F.clickViewLogs]);

  return (
    <Abs
      style={{
        left: SLACK.sidebar,
        right: 0,
        top: SLACK.messageTop,
        padding: "8px 20px",
        display: "flex",
        gap: 8,
        background: `rgba(255, 244, 204, ${0.75 * highlight})`,
        opacity: arrive,
        transform: `translateY(${(1 - arrive) * 14}px)`,
      }}
    >
      <DOAvatar size={36} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <MessageHeader time="7:01 PM" />
        <div style={{ display: "flex", alignItems: "center", gap: 8, height: 22, fontSize: 15, color: S.ink }}>
          <AlertBadge />
          <span>
            <b>DDoS attack detected</b> on <b>prod-drop1</b> — traffic is being blackholed
          </span>
        </div>
        <div
          style={{
            marginTop: 6,
            height: 220,
            boxSizing: "border-box",
            padding: "8px 12px",
            background: S.codeBg,
            border: `1px solid ${S.codeBorder}`,
            borderRadius: 4,
            fontFamily: mono,
            fontSize: 12,
            lineHeight: "18.5px",
            color: S.ink,
            whiteSpace: "pre",
            overflow: "hidden",
          }}
        >
          {PAYLOAD.join("\n")}
        </div>
        <div
          style={{
            marginTop: 10,
            width: SLACK.buttonWidth,
            height: SLACK.buttonHeight,
            boxSizing: "border-box",
            borderRadius: 6,
            border: `1px solid ${hover > 0.5 ? "#9A9A9A" : "#BBBBBB"}`,
            background: hover > 0.5 ? "#F8F8F8" : "#FFFFFF",
            boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 14,
            color: S.ink,
            transform: `scale(${1 - press * 0.04})`,
          }}
        >
          View DDoS logs
        </div>
      </div>
    </Abs>
  );
}

function EarlierMessage() {
  return (
    <Abs style={{ left: SLACK.sidebar, right: 0, top: 118, padding: "8px 20px", display: "flex", gap: 8 }}>
      <DOAvatar size={36} />
      <div>
        <MessageHeader time="2:14 PM" />
        <div style={{ fontSize: 15, color: S.ink, lineHeight: "22px" }}>
          Webhook connected. This channel will get DDoS attack start and blackhole alerts.
        </div>
      </div>
    </Abs>
  );
}

function Main() {
  return (
    <>
      <Abs
        style={{
          left: SLACK.sidebar,
          right: 0,
          top: SLACK.topBar,
          height: SLACK.header,
          borderBottom: `1px solid ${S.border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 6,
          fontWeight: 900,
          fontSize: 18,
          color: S.ink,
        }}
      >
        <span style={{ fontWeight: 400, color: S.muted }}>#</span>
        urgent-ddos-alerts
      </Abs>
      <EarlierMessage />
      <AlertMessage />
      <Abs
        style={{
          left: SLACK.sidebar + 20,
          right: 20,
          bottom: 16,
          height: 46,
          border: "1px solid #BBBBBB",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          padding: "0 14px",
          fontSize: 15,
          color: "#868686",
        }}
      >
        Message #urgent-ddos-alerts
      </Abs>
    </>
  );
}

/** Slack desktop window: the DDoS webhook lands in #urgent-ddos-alerts. */
export function SlackAlert() {
  const frame = useCurrentFrame();
  const view = slackView(frame);
  if (view.visible <= 0) return null;

  return (
    <>
      <Abs style={{ inset: 0, background: `rgba(3, 27, 78, ${0.32 * view.visible})` }} />
      <Abs
        style={{
          left: SLACK.left,
          top: SLACK.top,
          width: SLACK.width,
          height: SLACK.height,
          borderRadius: 12,
          overflow: "hidden",
          background: "#FFFFFF",
          fontFamily: lato,
          boxShadow: "0 30px 70px rgba(3, 27, 78, 0.35), 0 8px 20px rgba(3, 27, 78, 0.18)",
          opacity: view.visible,
          transformOrigin: `${view.originX}px ${view.originY}px`,
          transform: `translateY(${view.translateY}px) scale(${view.scale})`,
        }}
      >
        <Abs style={{ left: 0, right: 0, top: 0, height: SLACK.topBar, background: S.topBar }}>
          <Abs style={{ left: 14, top: 14, display: "flex", gap: 7 }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
            ))}
          </Abs>
          <Abs
            style={{
              left: "50%",
              top: 8,
              width: 380,
              height: 24,
              marginLeft: -190,
              borderRadius: 6,
              background: "rgba(255,255,255,0.16)",
              color: "rgba(255,255,255,0.75)",
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Search Acme Inc
          </Abs>
        </Abs>
        <Sidebar />
        <Main />
      </Abs>
    </>
  );
}
