'use client';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/store/gameStore';
import { MAX_SPEED, SPEED_INCREMENT } from '@/lib/constants';

export default function GameLoop() {
  useFrame((_, delta) => {
    const s = useGameStore.getState();
    if (s.status !== 'playing') return;

    const dt = Math.min(delta, 0.05);
    const newSpeed = Math.min(s.currentSpeed + SPEED_INCREMENT * 60 * dt, MAX_SPEED);
    s.setSpeed(newSpeed);
    s.incrementDistance(dt * newSpeed);
    s.tickPowerUps(dt);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('gameloop', { detail: { delta: dt, speed: newSpeed } }));
    }
  });

  return null;
}
