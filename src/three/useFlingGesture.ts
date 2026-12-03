import { useEffect, useRef, type RefObject } from 'react';

interface FlingCallbacks {
  onFling(): void;
}

export function useFlingGesture(target: RefObject<HTMLElement>, callbacks: FlingCallbacks): void {
  const ref = useRef(callbacks);
  ref.current = callbacks;

  useEffect(() => {
    const element = target.current;
    if (!element) return;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let moved = 0;
    let active = false;

    const down = (event: PointerEvent) => {
      active = true;
      startX = event.clientX;
      startY = event.clientY;
      startTime = event.timeStamp;
      moved = 0;
    };
    const move = (event: PointerEvent) => {
      if (!active) return;
      moved = Math.max(moved, Math.hypot(event.clientX - startX, event.clientY - startY));
    };
    const up = (event: PointerEvent) => {
      if (!active) return;
      active = false;
      const duration = Math.max(1, event.timeStamp - startTime);
      const speed = Math.hypot(event.clientX - startX, event.clientY - startY) / duration;
      if (moved > 110 && speed > 1.7) ref.current.onFling();
    };
    const cancel = () => {
      active = false;
    };

    element.addEventListener('pointerdown', down);
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerup', up);
    element.addEventListener('pointercancel', cancel);
    return () => {
      element.removeEventListener('pointerdown', down);
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerup', up);
      element.removeEventListener('pointercancel', cancel);
    };
  }, [target]);
}
