import type { ChatContext, ChatProvider } from './ChatProvider';
import { designAdvice } from './persona';

export interface LlmChatOptions {
  endpoint?: string;
  model?: string;
}

interface LlmResponse {
  text?: unknown;
}

export class LlmChat implements ChatProvider {
  readonly id = 'llm';
  readonly label = 'LLM (stub)';

  constructor(private readonly options: LlmChatOptions = {}) {}

  greet(): string {
    return 'Wire is open. The live model behind this desk is not connected yet, so I am reading from the script. Ask me for design advice.';
  }

  async reply(input: string, ctx: ChatContext): Promise<string> {
    if (!this.options.endpoint) {
      return 'No LLM endpoint configured. Set VITE_LLM_ENDPOINT at build time to wire a real model — no keys in client code, the browser only ever talks to your proxy.';
    }
    const response = await fetch(this.options.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input, context: { picks: ctx.picks }, model: this.options.model }),
    });
    if (!response.ok) throw new Error(`LLM endpoint failed: ${response.status}`);
    const data = (await response.json()) as LlmResponse;
    if (typeof data.text === 'string') return data.text;
    return designAdvice(ctx.picks);
  }
}
