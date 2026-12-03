import { BACKGROUNDS, GRAPHICS, TEXTS } from '../design/catalog';
import type { Picks } from '../types';

export function designAdvice(picks: Picks): string {
  const text = TEXTS[picks.text];
  const background = BACKGROUNDS[picks.background];
  const graphic = GRAPHICS[picks.graphic];
  const lines = [
    `Headline check: "${text.copy}". ${
      text.length === 'long'
        ? 'Long copy — it needs calm paper underneath or it turns to mush.'
        : 'Short copy — that one can take a loud ground and keep its voice.'
    }`,
    background.tone === 'dark'
      ? 'Torn paper reads like a front page ripped off a doorstep. Theatrical. Keep the graphic small so the tear does the talking.'
      : background.busy >= 1
        ? 'That dot screen keeps the eye moving. Good energy. Just keep the graphic light so nothing fights.'
        : 'Press grain is the quiet option. Clean. Almost suspiciously reasonable for this desk.',
    `The ${graphic.label.toLowerCase()} rides in spot color — one loud accent, like a sentence you underline twice.`,
  ];
  return lines.join(' ');
}
