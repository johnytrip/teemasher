import type { Picks } from '../types';
import { BACKGROUNDS, GRAPHICS, TEXTS } from './catalog';

export interface Rule {
  id: string;
  broken(picks: Picks): boolean;
  fix(picks: Picks): Picks;
  message: string;
}

export const RULES: Rule[] = [
  {
    id: 'contrast-graphic',
    broken: (p) => BACKGROUNDS[p.background].tone === 'dark' && GRAPHICS[p.graphic].weight === 2,
    fix: (p) => ({ ...p, graphic: 'book' }),
    message: 'Bolt drowns on torn paper — swapped in the open book.',
  },
  {
    id: 'clutter',
    broken: (p) =>
      TEXTS[p.text].length === 'long' && BACKGROUNDS[p.background].busy >= 1 && GRAPHICS[p.graphic].weight === 2,
    fix: (p) => ({ ...p, graphic: 'target' }),
    message: 'Too busy under a long headline — the target travels lighter.',
  },
  {
    id: 'noise-under-copy',
    broken: (p) => TEXTS[p.text].length === 'long' && BACKGROUNDS[p.background].busy === 2,
    fix: (p) => ({ ...p, background: 'halftone' }),
    message: 'Long copy needs calm paper — dropped in halftone dots.',
  },
  {
    id: 'too-quiet',
    broken: (p) =>
      TEXTS[p.text].length === 'short' && BACKGROUNDS[p.background].busy === 0 && GRAPHICS[p.graphic].weight === 1,
    fix: (p) => ({ ...p, background: 'halftone' }),
    message: 'Too quiet for this desk — halftone dots give it a pulse.',
  },
];

export function enforceRules(picks: Picks): { picks: Picks; messages: string[] } {
  let current = picks;
  const messages: string[] = [];
  for (let pass = 0; pass <= RULES.length; pass += 1) {
    const rule = RULES.find((candidate) => candidate.broken(current));
    if (!rule) break;
    current = rule.fix(current);
    messages.push(rule.message);
  }
  return { picks: current, messages };
}
