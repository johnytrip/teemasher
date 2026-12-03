export type EggId = 'taps' | 'hold' | 'fling';

export const TICKLE_LINES: string[] = [
  'Easy — I only giggle on the record.',
  'That belly is a certified no-spin zone.',
  'Ha! Filing this under unreasonable laughter.',
  'Careful, friend. The last person who did that got an exclusive.',
  'Tickling the staff? Bold editorial strategy.',
];

export const EGG_LINES: Record<EggId, string[]> = {
  taps: [
    'Five fast taps — telegraph code for "spin the correspondent".',
    'Message received. The belly now accepts press credentials.',
  ],
  hold: [
    'You hold on like a source who will not talk. Respect.',
    'Long silence, firm grip. That is how legends get interviewed.',
  ],
  fling: [
    'Whoa — swinging the whole newsroom. I will file from the floor.',
    'Flinging the reporter? That is one way to kill a story.',
  ],
};

export function pickLine(lines: string[]): string {
  const index = Math.floor(Math.random() * lines.length);
  return lines[index] ?? lines[0] ?? '';
}
