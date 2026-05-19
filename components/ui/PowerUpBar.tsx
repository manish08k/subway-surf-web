'use client';
import { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/gameStore';
import { PowerUpType } from '@/lib/types';

const POWER_UP_CONFIG: Record<PowerUpType, { label: string; emoji: string; color: string; bg: string }> = {
  jetpack:    { label: 'Jetpack',    emoji: '🚀', color: '#ef4444', bg: 'rgba(239,68,68,0.2)'   },
  magnet:     { label: 'Magnet',     emoji: '🧲', color: '#3b82f6', bg: 'rgba(59,130,246,0.2)'  },
  multiplier: { label: 'x2 Score',  emoji: '⭐', color: '#eab308', bg: 'rgba(234,179,8,0.2)'   },
  sneakers:   { label: 'Sneakers',  emoji: '👟', color: '#22c55e', bg: 'rgba(34,197,94,0.2)'   },
  hoverboard: { label: 'Hoverboard',emoji: '🛹', color: '#06b6d4', bg: 'rgba(6,182,212,0.2)'   },
};

interface BarItemProps {
  type: PowerUpType;
  remainingTime: number;
  maxTime: number;
}

function BarItem({ type, remainingTime, maxTime }: BarItemProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const cfg = POWER_UP_CONFIG[type];
  const isInfinite = maxTime === Infinity;

  useEffect(() => {
    if (!barRef.current || isInfinite) return;
    let rafId: number;
    const update = () => {
      if (barRef.current) {
        const pct = Math.max(0, (remainingTime / maxTime) * 100);
        barRef.current.style.width = `${pct}%`;
      }
      rafId = requestAnimationFrame(update);
    };
    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [remainingTime, maxTime, isInfinite]);

  return (
    <div
      className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl"
      style={{ background: cfg.bg, border: `1px solid ${cfg.color}40` }}
    >
      <div className="flex items-center gap-1.5">
        <span className="text-lg leading-none">{cfg.emoji}</span>
        <span className="text-xs font-bold text-white/80">{cfg.label}</span>
      </div>
      {isInfinite ? (
        <div className="flex items-center gap-1">
          <div
            className="w-4 h-4 rounded-full flex items-center justify-center text-xs"
            style={{ background: cfg.color, boxShadow: `0 0 8px ${cfg.color}` }}
          >
            🛡
          </div>
          <span className="text-xs" style={{ color: cfg.color }}>Active</span>
        </div>
      ) : (
        <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="h-full rounded-full transition-none"
            style={{ background: cfg.color, boxShadow: `0 0 4px ${cfg.color}`, width: '100%' }}
          />
        </div>
      )}
    </div>
  );
}

export default function PowerUpBar() {
  const activePowerUps = useGameStore(s => s.activePowerUps);

  if (activePowerUps.length === 0) return null;

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2 pointer-events-none">
      {activePowerUps.map(pu => (
        <BarItem
          key={pu.type}
          type={pu.type}
          remainingTime={pu.remainingTime}
          maxTime={pu.maxTime}
        />
      ))}
    </div>
  );
}
