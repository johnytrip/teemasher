import { BACKGROUNDS, GRAPHICS, TEXTS } from '../design/catalog';
import type { Picks, ShirtSize } from '../types';

export interface OrderRecord {
  id: string;
  createdAt: string;
  item: string;
  size: ShirtSize;
  picks: {
    text: string;
    background: string;
    graphic: string;
  };
  printFile: string;
  payment: string;
}

export function buildOrder(picks: Picks, size: ShirtSize): OrderRecord {
  return {
    id: `GPL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    item: 'Gonzo Print Lab custom tee',
    size,
    picks: {
      text: TEXTS[picks.text].copy,
      background: BACKGROUNDS[picks.background].label,
      graphic: GRAPHICS[picks.graphic].label,
    },
    printFile: 'gonzo-print.png',
    payment: 'none (prototype)',
  };
}
