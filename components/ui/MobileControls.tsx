'use client';
import { useEffect, useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { usePlayerInput } from '@/hooks/usePlayerInput';

export default function MobileControls() {
  const [isTouch, setIsTouch] = useState(false);
  const store = useGameStore;

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const moveLeft = () => {
    const s = store.getState();
    if (s.status !== 'playing') return;
    const newLane = Math.max(-1, s.lane - 1) as -1 | 0 | 1;
    s.setLane(newLane);
  };

  const moveRight = () => {
    const s = store.getState();
    if (s.status !== 'playing') return;
    const newLane = Math.min(1, s.lane + 1) as -1 | 0 | 1;
    s.setLane(newLane);
  };

  const jump = () => {
    const s = store.getState();
    if (s.status !== 'playing') return;
    if (!s.isJumping && !s.isRolling) {
      s.setJumping(true);
    }
  };

  const roll = () => {
    const s = store.getState();
    if (s.status !== 'playing') return;
    if (!s.isJumping && !s.isRolling) {
      s.setRolling(true);
    }
  };

  // Always register keyboard + swipe input regardless of device type
  usePlayerInput({ onLeft: moveLeft, onRight: moveRight, onJump: jump, onRoll: roll });

  if (!isTouch) return null;

  const btnClass = "absolute flex items-center justify-center text-3xl rounded-2xl select-none cursor-pointer transition-opacity duration-150";
  const btnStyle = {
    width: 64,
    height: 64,
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.2)',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
    opacity: 0.45,
  };

  const handleTouch = (fn: () => void) => (e: React.TouchEvent) => {
    e.preventDefault();
    fn();
    (e.currentTarget as HTMLElement).style.opacity = '0.75';
    setTimeout(() => {
      (e.currentTarget as HTMLElement).style.opacity = '0.45';
    }, 150);
  };

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Left arrow */}
      <div
        className={`${btnClass} pointer-events-auto`}
        style={{ ...btnStyle, left: 20, top: '50%', transform: 'translateY(-50%)' }}
        onTouchStart={handleTouch(moveLeft)}
      >
        ◀
      </div>
      {/* Right arrow */}
      <div
        className={`${btnClass} pointer-events-auto`}
        style={{ ...btnStyle, right: 20, top: '50%', transform: 'translateY(-50%)' }}
        onTouchStart={handleTouch(moveRight)}
      >
        ▶
      </div>
      {/* Jump */}
      <div
        className={`${btnClass} pointer-events-auto`}
        style={{ ...btnStyle, right: 20, bottom: 100 }}
        onTouchStart={handleTouch(jump)}
      >
        ▲
      </div>
      {/* Roll */}
      <div
        className={`${btnClass} pointer-events-auto`}
        style={{ ...btnStyle, left: 20, bottom: 100 }}
        onTouchStart={handleTouch(roll)}
      >
        ▼
      </div>
    </div>
  );
}
