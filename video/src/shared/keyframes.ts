import { Easing, interpolate } from "remotion";

export const ease = Easing.bezier(0.65, 0, 0.35, 1);

type Keyed = { f: number };

function segment<T extends Keyed>(keys: readonly T[], frame: number): [T, T, number] {
  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame >= a.f && frame <= b.f) {
      const t = b.f === a.f ? 1 : interpolate(frame, [a.f, b.f], [0, 1], { easing: ease });
      return [a, b, t];
    }
  }
  const last = keys[keys.length - 1];
  return [last, last, 1];
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

type Size = { width: number; height: number };
export type CameraKey = { f: number; x: number; y: number; s: number };
export type Camera = { x: number; y: number; s: number };

/**
 * Eased camera path over a page, clamped so the page always covers the whole viewport
 * (no empty edges at any zoom).
 */
export function makeCamera(keys: readonly CameraKey[], viewport: Size, page: Size) {
  const minScale = Math.max(viewport.width / page.width, viewport.height / page.height);
  return (frame: number): Camera => {
    const [a, b, t] = segment(keys, frame);
    const s = Math.max(minScale, lerp(Math.max(a.s, minScale), Math.max(b.s, minScale), t));
    const halfW = viewport.width / 2 / s;
    const halfH = viewport.height / 2 / s;
    return {
      x: clamp(lerp(a.x, b.x, t), halfW, page.width - halfW),
      y: clamp(lerp(a.y, b.y, t), halfH, page.height - halfH),
      s,
    };
  };
}

export function makePath(keys: readonly { f: number; x: number; y: number }[]) {
  return (frame: number) => {
    const [a, b, t] = segment(keys, frame);
    return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
  };
}

export function pageToScreen(px: number, py: number, cam: Camera, viewport: Size) {
  return {
    x: viewport.width / 2 + (px - cam.x) * cam.s,
    y: viewport.height / 2 + (py - cam.y) * cam.s,
  };
}

/** 0 → 1 over [start, start + duration], clamped and eased. */
export function progress(frame: number, start: number, duration: number) {
  return interpolate(frame, [start, start + duration], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
