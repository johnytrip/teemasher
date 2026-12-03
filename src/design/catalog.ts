import type { BackgroundId, GraphicId, TextId } from '../types';

export interface TextOption {
  readonly id: TextId;
  readonly label: string;
  readonly copy: string;
  readonly length: 'short' | 'long';
}

export interface BackgroundOption {
  readonly id: BackgroundId;
  readonly label: string;
  readonly tone: 'light' | 'dark';
  readonly busy: 0 | 1 | 2;
}

export interface GraphicOption {
  readonly id: GraphicId;
  readonly label: string;
  readonly weight: 1 | 2;
}

export const TEXTS: Record<TextId, TextOption> = {
  nature: {
    id: 'nature',
    label: 'Some Kind of Nature',
    copy: 'SOME KIND OF NATURE',
    length: 'long',
  },
  united: {
    id: 'united',
    label: 'United in Change',
    copy: 'UNITED IN CHANGE',
    length: 'short',
  },
  against: {
    id: 'against',
    label: '3.5% Against the Grain',
    copy: '3.5% AGAINST THE GRAIN',
    length: 'long',
  },
};

export const BACKGROUNDS: Record<BackgroundId, BackgroundOption> = {
  halftone: { id: 'halftone', label: 'Halftone dots', tone: 'light', busy: 1 },
  grain: { id: 'grain', label: 'Press grain', tone: 'light', busy: 0 },
  torn: { id: 'torn', label: 'Torn paper', tone: 'dark', busy: 2 },
};

export const GRAPHICS: Record<GraphicId, GraphicOption> = {
  target: { id: 'target', label: 'Target', weight: 1 },
  book: { id: 'book', label: 'Open book', weight: 1 },
  bolt: { id: 'bolt', label: 'Bolt', weight: 2 },
};
