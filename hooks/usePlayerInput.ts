import { useEffect, useRef, useCallback } from 'react';

interface InputCallbacks {
  onLeft: () => void;
  onRight: () => void;
  onJump: () => void;
  onRoll: () => void;
}

export function usePlayerInput(callbacks: InputCallbacks) {
  const lastAction = useRef<Record<string, number>>({});
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const gamepadRef = useRef<number | null>(null);
  const gamepadPrev = useRef<Record<string, boolean>>({});

  const debounce = useCallback((key: string, fn: () => void, delay = 150) => {
    const now = Date.now();
    if (!lastAction.current[key] || now - lastAction.current[key] > delay) {
      lastAction.current[key] = now;
      fn();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'ArrowLeft': case 'KeyA': debounce('left', callbacks.onLeft); break;
        case 'ArrowRight': case 'KeyD': debounce('right', callbacks.onRight); break;
        case 'ArrowUp': case 'KeyW': case 'Space': debounce('jump', callbacks.onJump); break;
        case 'ArrowDown': case 'KeyS': debounce('roll', callbacks.onRoll); break;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      touchStart.current = { x: t.clientX, y: t.clientY };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStart.current) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStart.current.x;
      const dy = t.clientY - touchStart.current.y;
      const minSwipe = 30;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (dx < -minSwipe) debounce('left', callbacks.onLeft);
        else if (dx > minSwipe) debounce('right', callbacks.onRight);
      } else {
        if (dy < -minSwipe) debounce('jump', callbacks.onJump);
        else if (dy > minSwipe) debounce('roll', callbacks.onRoll);
      }
      touchStart.current = null;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Gamepad polling
    let rafId: number;
    const pollGamepad = () => {
      const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (const gp of gamepads) {
        if (!gp) continue;
        const axes = gp.axes;
        const btns = gp.buttons;
        if (axes[0] < -0.5) debounce('left', callbacks.onLeft, 200);
        else if (axes[0] > 0.5) debounce('right', callbacks.onRight, 200);
        if (btns[0]?.pressed && !gamepadPrev.current['a']) debounce('jump', callbacks.onJump);
        if (btns[1]?.pressed && !gamepadPrev.current['b']) debounce('roll', callbacks.onRoll);
        gamepadPrev.current['a'] = btns[0]?.pressed ?? false;
        gamepadPrev.current['b'] = btns[1]?.pressed ?? false;
      }
      rafId = requestAnimationFrame(pollGamepad);
    };
    rafId = requestAnimationFrame(pollGamepad);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      cancelAnimationFrame(rafId);
    };
  }, [callbacks, debounce]);
}
