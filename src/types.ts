export type TextId = 'nature' | 'united' | 'against';
export type BackgroundId = 'halftone' | 'grain' | 'torn';
export type GraphicId = 'target' | 'book' | 'bolt';

export interface Picks {
  text: TextId;
  background: BackgroundId;
  graphic: GraphicId;
}

export type ShirtSize = 'S' | 'M' | 'L' | 'XL';
