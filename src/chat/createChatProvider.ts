import type { ChatProvider } from './ChatProvider';
import { LlmChat } from './LlmChat';
import { ScriptedChat } from './ScriptedChat';

const llmEndpoint = import.meta.env.VITE_LLM_ENDPOINT as string | undefined;

export function createChatProvider(): ChatProvider {
  if (llmEndpoint) return new LlmChat({ endpoint: llmEndpoint });
  return new ScriptedChat();
}
