import type { BackgroundId } from '../types';
import { PAPER } from './palette';

export function jitter(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function drawHalftone(ctx: CanvasRenderingContext2D, s: number, fg: string): void {
  const grid = 26;
  const step = s / grid;
  ctx.fillStyle = fg;
  for (let row = 0; row < grid; row += 1) {
    for (let col = 0; col < grid; col += 1) {
      if (jitter(row * 31 + col * 17) < 0.08) continue;
      const t = row / (grid - 1);
      const radius = step * (0.42 * (1 - t) + 0.06);
      ctx.globalAlpha = 0.15 + 0.12 * (1 - t);
      ctx.beginPath();
      ctx.arc(col * step + step / 2, row * step + step / 2, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function drawGrain(ctx: CanvasRenderingContext2D, s: number, fg: string): void {
  const specks = Math.floor((s * s) / 40);
  ctx.fillStyle = fg;
  for (let i = 0; i < specks; i += 1) {
    ctx.globalAlpha = 0.04 + jitter(i) * 0.12;
    const x = jitter(i * 3 + 1) * s;
    const y = jitter(i * 5 + 2) * s;
    const w = 1 + jitter(i * 7 + 3) * (s / 240);
    ctx.fillRect(x, y, w, w);
  }
  ctx.globalAlpha = 1;
}

function drawTorn(ctx: CanvasRenderingContext2D, s: number, base: string): void {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, s, s);
  const edge = (i: number) => (jitter(i) - 0.5) * s * 0.05;
  const segments = 18;
  const x0 = s * 0.07;
  const x1 = s * 0.93;
  const y0 = s * 0.07;
  const y1 = s * 0.93;
  ctx.beginPath();
  ctx.moveTo(x0 + edge(0), y0 + edge(1));
  for (let i = 1; i <= segments; i += 1) ctx.lineTo(x0 + ((x1 - x0) * i) / segments, y0 + edge(i * 2 + 3));
  for (let i = 1; i <= segments; i += 1) ctx.lineTo(x1 + edge(i * 2 + 100), y0 + ((y1 - y0) * i) / segments);
  for (let i = 1; i <= segments; i += 1) ctx.lineTo(x1 - ((x1 - x0) * i) / segments, y1 + edge(i * 2 + 200));
  for (let i = 1; i <= segments; i += 1) ctx.lineTo(x0 + edge(i * 2 + 300), y1 - ((y1 - y0) * i) / segments);
  ctx.closePath();
  ctx.fillStyle = PAPER;
  ctx.fill();
}

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  s: number,
  id: BackgroundId,
  fg: string,
  base: string,
): void {
  if (id === 'halftone') drawHalftone(ctx, s, fg);
  else if (id === 'grain') drawGrain(ctx, s, fg);
  else drawTorn(ctx, s, base);
}
