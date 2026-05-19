import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PowerUpState, PowerUpType } from '@/lib/types';
import { INITIAL_SPEED, MAX_SPEED, POWER_UP_DURATIONS, MILESTONE_INTERVALS } from '@/lib/constants';

interface GameStore {
  status: 'menu' | 'playing' | 'paused' | 'gameover';
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  restartGame: () => void;

  score: number;
  coins: number;
  distance: number;
  multiplier: number;
  highScore: number;
  addCoins: (amount: number) => void;
  addScore: (amount: number) => void;
  incrementDistance: (delta: number) => void;
  setMultiplier: (m: number) => void;

  currentSpeed: number;
  setSpeed: (speed: number) => void;

  lane: -1 | 0 | 1;
  isJumping: boolean;
  isRolling: boolean;
  isAlive: boolean;
  setLane: (lane: -1 | 0 | 1) => void;
  setJumping: (v: boolean) => void;
  setRolling: (v: boolean) => void;
  setAlive: (v: boolean) => void;

  activePowerUps: PowerUpState[];
  activatePowerUp: (type: PowerUpType) => void;
  tickPowerUps: (delta: number) => void;
  hasPowerUp: (type: PowerUpType) => boolean;

  screenShake: number;
  milestoneMessage: string | null;
  lastMilestoneChecked: number;
  triggerShake: (intensity: number) => void;
  showMilestone: (msg: string | null) => void;
}

const PLAYING_RESET = {
  score: 0, coins: 0, distance: 0, multiplier: 1,
  currentSpeed: INITIAL_SPEED,
  lane: 0 as const, isJumping: false, isRolling: false, isAlive: true,
  activePowerUps: [], screenShake: 0, milestoneMessage: null, lastMilestoneChecked: 0,
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      status: 'menu',
      startGame:   () => set({ status: 'playing', ...PLAYING_RESET }),
      pauseGame:   () => set({ status: 'paused' }),
      resumeGame:  () => set({ status: 'playing' }),
      endGame:     () => {
        const { score, highScore } = get();
        set({ status: 'gameover', isAlive: false, highScore: Math.max(score, highScore) });
      },
      restartGame: () => set(s => ({ status: 'playing', ...PLAYING_RESET, highScore: s.highScore })),

      score: 0, coins: 0, distance: 0, multiplier: 1, highScore: 0,
      addCoins: (amount) => set(s => ({ coins: s.coins + amount, score: s.score + amount * s.multiplier })),
      addScore:  (amount) => set(s => ({ score: s.score + amount })),
      incrementDistance: (delta) => {
        const s = get();
        const newDist  = s.distance + delta;
        const newScore = s.score + delta * 0.1 * s.multiplier;
        let milestone: string | null = null;
        for (const iv of MILESTONE_INTERVALS) {
          if (s.lastMilestoneChecked < iv && newDist >= iv) { milestone = `${iv}m!`; break; }
        }
        set({
          distance: newDist,
          score: newScore,
          ...(milestone ? { milestoneMessage: milestone, lastMilestoneChecked: newDist, screenShake: 0.3 } : {}),
        });
      },
      setMultiplier: (m) => set({ multiplier: m }),

      currentSpeed: INITIAL_SPEED,
      setSpeed: (speed) => set({ currentSpeed: speed }),

      lane: 0, isJumping: false, isRolling: false, isAlive: true,
      setLane:    (lane) => set({ lane }),
      setJumping: (v) => set({ isJumping: v }),
      setRolling: (v) => set({ isRolling: v }),
      setAlive:   (v) => set({ isAlive: v }),

      activePowerUps: [],
      activatePowerUp: (type) => {
        const duration = POWER_UP_DURATIONS[type] ?? 10;
        set(s => ({
          activePowerUps: [
            ...s.activePowerUps.filter(p => p.type !== type),
            { type, remainingTime: duration, maxTime: duration },
          ],
          multiplier: type === 'multiplier' ? Math.min(s.multiplier + 1, 3) : s.multiplier,
        }));
      },
      tickPowerUps: (delta) => set(s => ({
        activePowerUps: s.activePowerUps
          .map(p => ({ ...p, remainingTime: p.remainingTime === Infinity ? Infinity : p.remainingTime - delta }))
          .filter(p => p.remainingTime > 0),
      })),
      hasPowerUp: (type) => get().activePowerUps.some(p => p.type === type),

      screenShake: 0,
      milestoneMessage: null,
      lastMilestoneChecked: 0,
      triggerShake:  (intensity) => set({ screenShake: intensity }),
      showMilestone: (msg) => set({ milestoneMessage: msg }),
    }),
    {
      name: 'subway-surfers-save',
      partialize: (s) => ({ highScore: s.highScore }),
    }
  )
);
