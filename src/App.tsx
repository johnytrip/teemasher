import { useCallback, useMemo, useRef, useState } from 'react';
import { Stage } from './three/Stage';
import { Controls } from './ui/Controls';
import { OrderPanel } from './order/OrderPanel';
import { ChatPanel } from './chat/ChatPanel';
import { GrainOverlay } from './ui/GrainOverlay';
import { SpeechBubble } from './ui/SpeechBubble';
import { Toast } from './ui/Toast';
import { useToast } from './ui/useToast';
import { createChatProvider } from './chat/createChatProvider';
import { enforceRules } from './design/rules';
import { randomPicks } from './design/random';
import { EGG_LINES, TICKLE_LINES, pickLine, type EggId } from './quirks/eggs';
import type { Picks } from './types';

const DEFAULT_PICKS: Picks = { text: 'nature', background: 'halftone', graphic: 'target' };

export default function App() {
  const [picks, setPicks] = useState<Picks>(DEFAULT_PICKS);
  const [speech, setSpeech] = useState<string | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const { toast, showToast } = useToast();
  const speechTimer = useRef<number | undefined>(undefined);
  const chatProvider = useMemo(() => createChatProvider(), []);

  const say = useCallback((line: string) => {
    setSpeech(line);
    window.clearTimeout(speechTimer.current);
    speechTimer.current = window.setTimeout(() => setSpeech(null), 3800);
  }, []);

  const changePicks = useCallback(
    (next: Picks) => {
      const result = enforceRules(next);
      setPicks(result.picks);
      if (result.messages.length > 0) showToast(result.messages[result.messages.length - 1]);
    },
    [showToast],
  );

  const randomise = useCallback(() => {
    const result = randomPicks();
    setPicks(result.picks);
    showToast(
      result.messages.length > 0
        ? result.messages[result.messages.length - 1]
        : 'The typewriter decided. Fresh combo, press-approved.',
    );
  }, [showToast]);

  const handleTickle = useCallback(() => {
    say(pickLine(TICKLE_LINES));
  }, [say]);

  const handleEgg = useCallback(
    (egg: EggId) => {
      say(pickLine(EGG_LINES[egg]));
    },
    [say],
  );

  return (
    <div className="app">
      <GrainOverlay />
      <header className="topbar">
        <h1>Gonzo Print Lab</h1>
        <p className="tagline">mobile tee desk · prototype</p>
      </header>
      <main className="stageWrap">
        <Stage picks={picks} onTickle={handleTickle} onEgg={handleEgg} />
        <SpeechBubble line={speech} />
        <button className="fab" onClick={() => setChatOpen(true)}>
          Talk
        </button>
      </main>
      <Controls picks={picks} onChange={changePicks} onRandomise={randomise} onOrder={() => setOrderOpen(true)} />
      {orderOpen && <OrderPanel picks={picks} onClose={() => setOrderOpen(false)} onToast={showToast} />}
      {chatOpen && <ChatPanel provider={chatProvider} picks={picks} onClose={() => setChatOpen(false)} />}
      <Toast message={toast} />
    </div>
  );
}
