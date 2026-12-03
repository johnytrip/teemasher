import { useCallback, useRef, useState } from 'react';
import type { ChatMessage, ChatProvider } from './ChatProvider';
import type { Picks } from '../types';

let nextId = 0;
const messageId = () => {
  nextId += 1;
  return `m${nextId}`;
};

export function useChat(provider: ChatProvider, picks: Picks) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const greeted = useRef(false);

  const ensureGreet = useCallback(() => {
    if (greeted.current) return;
    greeted.current = true;
    setMessages([{ id: messageId(), role: 'character', text: provider.greet({ picks }) }]);
  }, [provider, picks]);

  const send = useCallback(
    async (text: string) => {
      const clean = text.trim();
      if (!clean || busy) return;
      setMessages((prev) => [...prev, { id: messageId(), role: 'user', text: clean }]);
      setBusy(true);
      try {
        const reply = await provider.reply(clean, { picks });
        setMessages((prev) => [...prev, { id: messageId(), role: 'character', text: reply }]);
      } catch {
        setMessages((prev) => [
          ...prev,
          { id: messageId(), role: 'character', text: 'The wire went dead. Try that again.' },
        ]);
      } finally {
        setBusy(false);
      }
    },
    [provider, picks, busy],
  );

  return { messages, busy, send, ensureGreet };
}
