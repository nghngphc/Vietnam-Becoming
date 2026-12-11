import { useEffect, useRef } from 'react';
import type { WorldId } from '../content/types';
import { useApp } from '../lib/app';

/**
 * One generative, touch-responsive motion system per Ideal World.
 * Each routine is a pure function of (time, pointer) so a single still frame can be
 * rendered when motion is reduced. See docs/04-design-and-motion-system.md.
 */
type Kind = WorldId | 'all';
interface Frame {
  c: CanvasRenderingContext2D; w: number; h: number; t: number;
  px: number; py: number; color: string; seed: number[];
}

const TAU = Math.PI * 2;
const ease = (x: number) => x * x * (3 - 2 * x);
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/** 1 Heritage — weave → form: nested woven squares relax into contemporary shapes. */
function heritage({ c, w, h, t, px, py, color }: Frame) {
  const s = Math.max(46, Math.min(w, h) / 7);
  c.strokeStyle = color;
  c.lineWidth = Math.max(1.5, s / 26);
  for (let y = -s / 2; y < h + s; y += s) {
    for (let x = -s / 2; x < w + s; x += s) {
      const near = 1 - clamp(Math.hypot(x - px, y - py) / (s * 3.2));
      const m = clamp(0.5 + 0.5 * Math.sin(t * 0.5 - (x + y) / (s * 3.2)) + near * 0.7);
      const k = ease(m);
      for (let i = 0; i < 3; i++) {
        const r = (s * 0.44 * (3 - i)) / 3;
        c.save();
        c.translate(x, y);
        c.rotate((1 - k) * (Math.PI / 4) + (i % 2 ? 1 : -1) * k * 0.2 * i);
        c.globalAlpha = 0.9 - i * 0.2;
        c.beginPath();
        c.roundRect(-r, -r, r * 2, r * 2, r * k);
        c.stroke();
        c.restore();
      }
    }
  }
}

/** 2 Together — two line systems drift across each other; crossings form a third. */
function together({ c, w, h, t, px, py, color }: Frame) {
  const gap = Math.max(34, Math.min(w, h) / 11);
  const R = Math.hypot(w, h);
  const a1 = 0.5 + Math.sin(t * 0.13) * 0.25 + (px / w - 0.5) * 0.3;
  const a2 = -0.6 + Math.cos(t * 0.11) * 0.25 + (py / h - 0.5) * 0.3;
  const o1 = (t * 9) % gap;
  const o2 = (t * 7) % gap;
  const line = (a: number, o: number, alpha: number, dash: number[]) => {
    c.save();
    c.translate(w / 2, h / 2);
    c.rotate(a);
    c.globalAlpha = alpha;
    c.setLineDash(dash);
    c.beginPath();
    for (let d = -R; d < R; d += gap) { c.moveTo(-R, d + o); c.lineTo(R, d + o); }
    c.stroke();
    c.restore();
  };
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 1.5;
  line(a1, o1, 0.45, []);
  line(a2, o2, 0.45, [2, 7]);
  // intersections of the two families = the third pattern
  const s1 = Math.sin(a1), c1 = Math.cos(a1), s2 = Math.sin(a2), c2 = Math.cos(a2);
  const det = -s1 * c2 + c1 * s2;
  if (Math.abs(det) < 0.05) return;
  c.globalAlpha = 0.95;
  const n = Math.ceil(R / gap);
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      const d1 = i * gap + o1, d2 = j * gap + o2;
      const x = (d1 * -c2 + c1 * d2) / det * -1, y = (-s1 * d2 + d1 * s2) / det;
      const X = w / 2 + x, Y = h / 2 + y;
      if (X < -10 || Y < -10 || X > w + 10 || Y > h + 10) continue;
      const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 0.7 + j * 0.9);
      c.beginPath();
      c.arc(X, Y, 1.5 + pulse * gap * 0.11, 0, TAU);
      c.fill();
    }
  }
}

/** 3 Postcode — boundaries dissolve: crowded points spread until the field is evenly lit. */
function postcode({ c, w, h, t, px, py, color, seed }: Frame) {
  const cyc = (t % 14) / 14;
  const k = ease(clamp(cyc < 0.6 ? cyc / 0.45 : (1 - cyc) / 0.3));
  const cols = Math.max(5, Math.round(w / 90)), rows = Math.max(6, Math.round(h / 90));
  const cw = w / cols, ch = h / rows;
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 1.5;
  c.globalAlpha = 0.5 * (1 - k);
  c.beginPath();
  for (let i = 1; i < cols; i++) { c.moveTo(i * cw, 0); c.lineTo(i * cw, h); }
  for (let j = 1; j < rows; j++) { c.moveTo(0, j * ch); c.lineTo(w, j * ch); }
  c.stroke();
  const hubs = [[w * 0.3, h * 0.24], [w * 0.68, h * 0.74]];
  const n = cols * rows * 3;
  for (let i = 0; i < n; i++) {
    const r1 = seed[i % seed.length], r2 = seed[(i * 7 + 3) % seed.length], r3 = seed[(i * 13 + 5) % seed.length];
    const hub = hubs[i % 2];
    const hx = hub[0] + Math.cos(r1 * TAU) * r2 * cw * 0.9, hy = hub[1] + Math.sin(r1 * TAU) * r2 * ch * 0.9;
    const cell = Math.floor(i / 3);
    const tx = ((cell % cols) + 0.2 + r2 * 0.6) * cw, ty = (Math.floor(cell / cols) + 0.2 + r3 * 0.6) * ch;
    const kk = ease(clamp(k * 1.5 - r3 * 0.5));
    let x = hx + (tx - hx) * kk, y = hy + (ty - hy) * kk;
    const d = Math.hypot(x - px, y - py);
    if (d < 90) { x += ((x - px) / (d + 1)) * (90 - d) * 0.25; y += ((y - py) / (d + 1)) * (90 - d) * 0.25; }
    c.globalAlpha = 0.45 + 0.5 * kk;
    c.beginPath();
    c.arc(x, y, 2.2 + r1 * 2.4, 0, TAU);
    c.fill();
  }
}

/** 4 Delta — ripples become currents along a river line. Touch adds a ripple. */
function delta({ c, w, h, t, px, py, color }: Frame) {
  c.strokeStyle = color; c.lineWidth = 1.6;
  const river = (u: number) => [w * (0.5 + 0.3 * Math.sin(u * 5 + 0.6) * (0.4 + u * 0.6)), h * u] as const;
  c.globalAlpha = 0.5;
  for (let b = 0; b < 3; b++) {
    c.beginPath();
    for (let u = 0; u <= 1.001; u += 0.02) {
      const [x, y] = river(u);
      const spread = b === 0 ? 0 : (b === 1 ? -1 : 1) * Math.max(0, u - 0.45) * w * 0.38;
      if (u === 0) c.moveTo(x + spread, y); else c.lineTo(x + spread, y);
    }
    c.stroke();
  }
  const sources: number[][] = [];
  for (let i = 0; i < 7; i++) { const [x, y] = river(0.1 + i * 0.13); sources.push([x, y, i * 0.37]); }
  sources.push([px, py, 0.1]);
  const maxR = Math.min(w, h) * 0.42;
  for (const [x, y, ph] of sources) {
    for (let r = 0; r < 3; r++) {
      const p = (t * 0.16 + ph + r / 3) % 1;
      c.globalAlpha = (1 - p) * 0.75;
      c.beginPath();
      c.arc(x, y, 6 + p * maxR, 0, TAU);
      c.stroke();
    }
  }
}

/** 5 Learn — orbits that find a centre: travellers arrive from every edge at one point. */
function learn({ c, w, h, t, px, py, color, seed }: Frame) {
  const cx = w * 0.5 + (px - w / 2) * 0.08, cy = h * 0.5 + (py - h / 2) * 0.08;
  const R = Math.hypot(w, h) * 0.6;
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 1.4;
  for (let i = 1; i <= 6; i++) {
    c.globalAlpha = 0.16 + i * 0.05;
    c.setLineDash([3, 6 + i * 2]);
    c.beginPath();
    c.ellipse(cx, cy, (R * i) / 7, (R * i) / 9, t * 0.03 * (i % 2 ? 1 : -1) + i, 0, TAU);
    c.stroke();
  }
  c.setLineDash([]);
  for (let i = 0; i < 46; i++) {
    const a0 = seed[i] * TAU, sp = 0.05 + seed[i + 50] * 0.05;
    const p = (t * sp + seed[i + 100]) % 1;
    const r = R * (1 - ease(p));
    const a = a0 + p * 2.4;
    c.globalAlpha = 0.25 + p * 0.75;
    c.beginPath();
    for (let k = 0; k < 14; k++) {
      const q = Math.max(0, p - k * 0.012), rr = R * (1 - ease(q)), aa = a0 + q * 2.4;
      const X = cx + Math.cos(aa) * rr, Y = cy + Math.sin(aa) * rr * 0.8;
      if (k === 0) c.moveTo(X, Y); else c.lineTo(X, Y);
    }
    c.stroke();
    c.beginPath();
    c.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8, 2 + p * 2.5, 0, TAU);
    c.fill();
  }
  c.globalAlpha = 0.9;
  c.beginPath();
  c.arc(cx, cy, 9 + Math.sin(t * 1.6) * 3, 0, TAU);
  c.fill();
}

/** 6 Discovery — points become a network; proximity forms a link that holds. */
function discovery({ c, w, h, t, px, py, color, seed }: Frame) {
  const n = Math.round(clamp((w * h) / 16000, 26, 80));
  const grow = clamp(((t % 26) / 26) * 2.2);
  const pts: number[][] = [];
  for (let i = 0; i < n; i++) {
    const x = (seed[i] + 0.06 * Math.sin(t * 0.21 + i)) * w;
    const y = (seed[i + 90] + 0.06 * Math.cos(t * 0.17 + i * 1.7)) * h;
    pts.push([x, y]);
  }
  pts.push([px, py]);
  const reach = Math.min(w, h) * (0.1 + 0.2 * grow);
  c.strokeStyle = color; c.fillStyle = color; c.lineWidth = 1.2;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d < reach) {
        c.globalAlpha = (1 - d / reach) * 0.8;
        c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[j][0], pts[j][1]); c.stroke();
      }
    }
  }
  c.globalAlpha = 1;
  for (let i = 0; i < n; i++) {
    c.beginPath();
    c.arc(pts[i][0], pts[i][1], 2.5 + seed[i + 40] * 3, 0, TAU);
    c.fill();
  }
}

const routines: Record<WorldId, (f: Frame) => void> = { heritage, together, postcode, delta, learn, discovery };
const order: WorldId[] = ['heritage', 'together', 'postcode', 'delta', 'learn', 'discovery'];

/** Render one still frame of a world's system — used by the share card. */
export function drawWorldStill(c: CanvasRenderingContext2D, kind: WorldId, w: number, h: number, color: string) {
  const seed: number[] = [];
  let s = 20300;
  for (let i = 0; i < 400; i++) { s = (s * 16807) % 2147483647; seed.push(s / 2147483647); }
  c.save();
  routines[kind]({ c, w, h, t: 7.5, px: w * 0.7, py: h * 0.3, color, seed });
  c.restore();
  c.globalAlpha = 1; c.setLineDash([]);
}

interface Props {
  kind: Kind;
  color: string;
  /** colours per world, used when kind === 'all' (final chapter) */
  palette?: string[];
  opacity?: number;
}

export function WorldCanvas({ kind, color, palette, opacity = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { motion } = useApp();

  useEffect(() => {
    const cv = ref.current!;
    const c = cv.getContext('2d')!;
    // deterministic pseudo-random seed so stills and exports are repeatable
    const seed: number[] = [];
    let s = 20300;
    for (let i = 0; i < 400; i++) { s = (s * 16807) % 2147483647; seed.push(s / 2147483647); }
    let w = 0, h = 0, raf = 0, visible = true;
    const ptr = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const size = () => {
      const r = cv.getBoundingClientRect();
      const d = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      cv.width = Math.max(1, Math.round(w * d)); cv.height = Math.max(1, Math.round(h * d));
      c.setTransform(d, 0, 0, d, 0, 0);
      if (ptr.x < -999) { ptr.x = ptr.tx = w * 0.62; ptr.y = ptr.ty = h * 0.4; }
    };
    const draw = (ms: number) => {
      const t = motion ? ms / 1000 : 7.5;
      ptr.x += (ptr.tx - ptr.x) * 0.08; ptr.y += (ptr.ty - ptr.y) * 0.08;
      c.clearRect(0, 0, w, h);
      c.globalAlpha = 1; c.setLineDash([]);
      if (kind === 'all') {
        // final chapter: all six systems share one field, one band each
        const bw = w / 6;
        order.forEach((id, i) => {
          c.save();
          c.beginPath(); c.rect(i * bw, 0, bw + 1, h); c.clip();
          routines[id]({ c, w, h, t, px: ptr.x, py: ptr.y, color: palette?.[i] ?? color, seed });
          c.restore();
          c.globalAlpha = 1; c.setLineDash([]);
        });
      } else {
        routines[kind]({ c, w, h, t, px: ptr.x, py: ptr.y, color, seed });
      }
      if (motion && visible) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top;
    };
    const ro = new ResizeObserver(() => { size(); if (!motion) draw(0); });
    ro.observe(cv);
    size();
    const vis = () => {
      visible = !document.hidden;
      if (visible && motion) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    };
    document.addEventListener('visibilitychange', vis);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      document.removeEventListener('visibilitychange', vis);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
    };
  }, [kind, color, motion, palette]);

  return <canvas ref={ref} className="world-canvas" style={{ opacity }} aria-hidden="true" />;
}
