import { useEffect, useState, type FormEvent } from 'react';
import type { ChatProvider } from './ChatProvider';
import { useChat } from './useChat';
import type { Picks } from '../types';

const QUICK_PROMPTS = ['Design advice', 'Who are you?', 'Randomise?'];

interface ChatPanelProps {
  provider: ChatProvider;
  picks: Picks;
  onClose(): void;
}

export function ChatPanel({ provider, picks, onClose }: ChatPanelProps) {
  const { messages, busy, send, ensureGreet } = useChat(provider, picks);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    ensureGreet();
  }, [ensureGreet]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    void send(text);
  };

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Chat with the character">
      <div className="sheet chatSheet">
        <div className="sheetHead">
          <h2>Talk to Scoop</h2>
          <button className="iconBtn" onClick={onClose} aria-label="Close chat">
            ×
          </button>
        </div>
        <div className="chatLog">
          {messages.map((message) => (
            <div key={message.id} className={`bubble ${message.role}`}>
              {message.text}
            </div>
          ))}
          {busy && <div className="bubble character">…</div>}
        </div>
        <div className="quickRow">
          {QUICK_PROMPTS.map((prompt) => (
            <button key={prompt} onClick={() => void send(prompt)} disabled={busy}>
              {prompt}
            </button>
          ))}
        </div>
        <form className="chatForm" onSubmit={submit}>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type at the typewriter…"
            aria-label="Message"
          />
          <button type="submit" disabled={busy || draft.trim().length === 0}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
