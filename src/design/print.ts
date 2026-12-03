import type { Picks } from '../types';
import { BACKGROUNDS } from './catalog';
import { INK, PAPER } from './palette';
import { drawBackground } from './printBackgrounds';
import { drawGraphic, drawRuleBar, drawTextBlock } from './printMarks';

export { PRINT_SIZE, SPOT } from './palette';

export function renderPrint(canvas: HTMLCanvasElement, picks: Picks): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const s = canvas.width;
  const background = BACKGROUNDS[picks.background];
  const base = background.tone === 'dark' ? INK : PAPER;
  const fg = background.tone === 'dark' ? PAPER : INK;
  const onTorn = picks.background === 'torn';
  const textColor = onTorn ? INK : fg;
  const halo = onTorn ? PAPER : base;

  ctx.clearRect(0, 0, s, s);
  drawBackground(ctx, s, picks.background, fg, base);
  const textBottom = drawTextBlock(ctx, s, picks.text, textColor, halo);
  drawRuleBar(ctx, s, textBottom);
  drawGraphic(ctx, s, picks.graphic);
}

export function printDataUrl(picks: Picks, size = 512): string {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  renderPrint(canvas, picks);
  return canvas.toDataURL('image/png');
}

export function downloadPrintPng(picks: Picks, size = 2048): void {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  renderPrint(canvas, picks);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'gonzo-print.png';
    anchor.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
