import type { Picks } from '../types';
import { BACKGROUNDS, GRAPHICS, TEXTS } from './catalog';
import { enforceRules } from './rules';

const pickOf = <T extends string>(values: T[]): T => {
  const index = Math.floor(Math.random() * values.length);
  return values[index] ?? values[0];
};

export function randomPicks(): { picks: Picks; messages: string[] } {
  const picks: Picks = {
    text: pickOf(Object.keys(TEXTS) as Picks['text'][]),
    background: pickOf(Object.keys(BACKGROUNDS) as Picks['background'][]),
    graphic: pickOf(Object.keys(GRAPHICS) as Picks['graphic'][]),
  };
  return enforceRules(picks);
}
