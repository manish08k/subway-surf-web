'use client';
import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import GameCanvas from './GameCanvas';
import HUD from '@/components/ui/HUD';
import MainMenu from '@/components/ui/MainMenu';
import GameOverScreen from '@/components/ui/GameOverScreen';
import PowerUpBar from '@/components/ui/PowerUpBar';
import MilestoneToast from '@/components/ui/MilestoneToast';
import PauseMenu from '@/components/ui/PauseMenu';
import MobileControls from '@/components/ui/MobileControls';

function KeyboardInput() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = useGameStore.getState();
      if (s.status === 'paused') {
        if (e.code === 'Escape' || e.code === 'KeyP') s.resumeGame();
        return;
      }
      if (s.status !== 'playing') return;
      switch (e.code) {
        case 'ArrowLeft': case 'KeyA':
          s.setLane(Math.max(-1, s.lane - 1) as -1 | 0 | 1); break;
        case 'ArrowRight': case 'KeyD':
          s.setLane(Math.min(1, s.lane + 1) as -1 | 0 | 1); break;
        case 'ArrowUp': case 'KeyW': case 'Space':
          e.preventDefault();
          if (!s.isJumping && !s.isRolling) s.setJumping(true); break;
        case 'ArrowDown': case 'KeyS':
          if (!s.isJumping && !s.isRolling) s.setRolling(true); break;
        case 'Escape': case 'KeyP':
          s.pauseGame(); break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return null;
}

export default function GameShell() {
  const status = useGameStore(s => s.status);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      <KeyboardInput />
      <div style={{ visibility: status === 'menu' ? 'hidden' : 'visible', width: '100%', height: '100%' }}>
        <GameCanvas />
      </div>
      {status === 'menu' && <MainMenu />}
      {status === 'paused' && <PauseMenu />}
      {status === 'gameover' && <GameOverScreen />}
      {(status === 'playing' || status === 'paused') && <HUD />}
      {status === 'playing' && <PowerUpBar />}
      {status === 'playing' && <MilestoneToast />}
      {status === 'playing' && <MobileControls />}
    </div>
  );
}
