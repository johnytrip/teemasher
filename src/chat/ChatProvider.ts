import type { Picks } from '../types';

export type ChatRole = 'user' | 'character';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
}

export interface ChatContext {
  picks: Picks;
}

export interface ChatProvider {
  readonly id: string;
  readonly label: string;
  greet(ctx: ChatContext): string;
  reply(input: string, ctx: ChatContext): Promise<string>;
}
