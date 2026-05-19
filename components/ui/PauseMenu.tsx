'use client';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

export default function PauseMenu() {
  const resumeGame = useGameStore(s => s.resumeGame);
  const score = useGameStore(s => s.score);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape' || e.code === 'KeyP') {
        const status = useGameStore.getState().status;
        if (status === 'playing') useGameStore.getState().pauseGame();
        else if (status === 'paused') useGameStore.getState().resumeGame();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="flex flex-col items-center gap-8 bg-gray-900/90 rounded-3xl px-16 py-12 border border-white/10"
        style={{ boxShadow: '0 0 60px rgba(0,0,0,0.8)' }}
      >
        <h2 className="text-5xl font-black text-white tracking-tight">PAUSED</h2>

        <div className="bg-black/30 rounded-2xl px-8 py-3 text-center">
          <p className="text-gray-400 text-sm uppercase tracking-widest">Current Score</p>
          <p className="text-white text-2xl font-black">{Math.floor(score).toLocaleString()}</p>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={resumeGame}
            className="w-full py-4 rounded-2xl font-black text-xl text-white cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #f97316, #eab308)',
              boxShadow: '0 4px 20px rgba(249,115,22,0.4)',
            }}
          >
            RESUME
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => useGameStore.setState({ status: 'menu' })}
            className="w-full py-4 rounded-2xl font-bold text-lg text-white/60 border border-white/20 cursor-pointer bg-white/5"
          >
            Quit to Menu
          </motion.button>
        </div>

        <p className="text-white/30 text-sm">Press <kbd className="bg-white/10 px-2 py-0.5 rounded text-xs font-mono">ESC</kbd> to resume</p>
      </motion.div>
    </motion.div>
  );
}
