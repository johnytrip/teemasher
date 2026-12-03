import type { GraphicId, TextId } from '../types';
import { TEXTS } from './catalog';
import { HEAD_FONT, SPOT } from './palette';

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawTextBlock(
  ctx: CanvasRenderingContext2D,
  s: number,
  textId: TextId,
  color: string,
  halo: string | null,
): number {
  const copy = TEXTS[textId].copy;
  const maxWidth = s * 0.76;
  let size = s * 0.17;
  let lines = [copy];
  for (;;) {
    ctx.font = `900 ${size}px ${HEAD_FONT}`;
    lines = wrapText(ctx, copy, maxWidth);
    const blockHeight = lines.length * size * 1.05;
    const fitsWidth = lines.every((line) => ctx.measureText(line).width <= maxWidth);
    if ((fitsWidth && blockHeight <= s * 0.5) || size <= s * 0.055) break;
    size *= 0.93;
  }
  const lineHeight = size * 1.05;
  const top = s * 0.15;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.lineJoin = 'round';
  lines.forEach((line, i) => {
    const y = top + i * lineHeight;
    if (halo) {
      ctx.lineWidth = size * 0.18;
      ctx.strokeStyle = halo;
      ctx.strokeText(line, s / 2, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(line, s / 2, y);
  });
  return top + lines.length * lineHeight;
}

export function drawRuleBar(ctx: CanvasRenderingContext2D, s: number, textBottom: number): void {
  const y = Math.min(textBottom + s * 0.025, s * 0.6);
  ctx.fillStyle = SPOT;
  ctx.fillRect(s / 2 - s * 0.09, y, s * 0.18, Math.max(3, s * 0.012));
}

function drawTarget(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
  ctx.fill();
}

function drawBook(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  const w = r * 1.7;
  const h = r * 1.1;
  ctx.beginPath();
  ctx.moveTo(cx, cy - h * 0.5);
  ctx.quadraticCurveTo(cx - w * 0.5, cy - h * 0.7, cx - w, cy - h * 0.4);
  ctx.lineTo(cx - w, cy + h * 0.5);
  ctx.quadraticCurveTo(cx - w * 0.5, cy + h * 0.25, cx, cy + h * 0.55);
  ctx.quadraticCurveTo(cx + w * 0.5, cy + h * 0.25, cx + w, cy + h * 0.5);
  ctx.lineTo(cx + w, cy - h * 0.4);
  ctx.quadraticCurveTo(cx + w * 0.5, cy - h * 0.7, cx, cy - h * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.strokeStyle = 'rgba(16, 16, 16, 0.35)';
  ctx.lineWidth = r * 0.08;
  ctx.beginPath();
  ctx.moveTo(cx, cy - h * 0.5);
  ctx.lineTo(cx, cy + h * 0.55);
  ctx.stroke();
  ctx.restore();
}

function drawBolt(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  const k = r * 1.7;
  const points: Array<[number, number]> = [
    [-0.08, -0.5],
    [0.42, -0.5],
    [0.12, -0.08],
    [0.34, -0.08],
    [-0.26, 0.5],
    [-0.04, 0.06],
    [-0.3, 0.06],
  ];
  ctx.beginPath();
  points.forEach(([px, py], i) => {
    const x = cx + px * k;
    const y = cy + py * k;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fill();
}

export function drawGraphic(ctx: CanvasRenderingContext2D, s: number, id: GraphicId): void {
  const cx = s / 2;
  const cy = s * 0.79;
  const r = s * 0.1;
  ctx.strokeStyle = SPOT;
  ctx.fillStyle = SPOT;
  ctx.lineWidth = s * 0.018;
  if (id === 'target') drawTarget(ctx, cx, cy, r);
  else if (id === 'book') drawBook(ctx, cx, cy, r);
  else drawBolt(ctx, cx, cy, r);
}
