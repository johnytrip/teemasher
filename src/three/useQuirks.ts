import { useRef } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import type { EggId } from '../quirks/eggs';

export interface QuirkAnimState {
  wiggle: number;
  spinLeft: number;
  hat: number;
  squint: number;
  blinkIn: number;
  blinkFor: number;
  taps: number[];
  lastTickle: number;
}

const initialAnim = (): QuirkAnimState => ({
  wiggle: 0,
  spinLeft: 0,
  hat: 0,
  squint: 0,
  blinkIn: 3,
  blinkFor: 0,
  taps: [],
  lastTickle: 0,
});

export function useQuirks(onTickle: () => void, onEgg: (egg: EggId) => void) {
  const anim = useRef<QuirkAnimState>(initialAnim());
  const holdTimer = useRef<number | undefined>(undefined);
  const holdAt = useRef({ x: 0, y: 0 });

  const clearHold = () => {
    if (holdTimer.current !== undefined) {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = undefined;
    }
  };

  const countTap = () => {
    const a = anim.current;
    const now = performance.now();
    a.taps = a.taps.filter((t) => now - t < 700);
    a.taps.push(now);
    if (a.taps.length >= 5) {
      a.taps = [];
      a.spinLeft = Math.PI * 2;
      onEgg('taps');
    }
  };

  const tickle = () => {
    const a = anim.current;
    const now = performance.now();
    if (now - a.lastTickle < 850) return;
    a.lastTickle = now;
    a.wiggle = 1;
    onTickle();
  };

  const onDown = (event: ThreeEvent<PointerEvent>) => {
    countTap();
    holdAt.current = { x: event.nativeEvent.clientX, y: event.nativeEvent.clientY };
    clearHold();
    holdTimer.current = window.setTimeout(() => {
      holdTimer.current = undefined;
      anim.current.squint = 1.6;
      onEgg('hold');
    }, 900);
  };

  const onMove = (event: ThreeEvent<PointerEvent>) => {
    if (holdTimer.current === undefined) return;
    const dx = event.nativeEvent.clientX - holdAt.current.x;
    const dy = event.nativeEvent.clientY - holdAt.current.y;
    if (Math.hypot(dx, dy) > 14) clearHold();
  };

  const onBellyDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    clearHold();
    countTap();
    tickle();
  };

  const onBellyMove = (event: ThreeEvent<PointerEvent>) => {
    if (event.nativeEvent.buttons === 0) return;
    event.stopPropagation();
    tickle();
  };

  return { anim, handlers: { onDown, onMove, onUp: clearHold, onBellyDown, onBellyMove } };
}
