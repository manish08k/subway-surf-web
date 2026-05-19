'use client';
import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

function AnimatedNumber({ value }: { value: number }) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={Math.floor(value / 50)}
        initial={{ scale: 1.4, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.15 }}
        className="inline-block tabular-nums"
      >
        {Math.floor(value).toLocaleString()}
      </motion.span>
    </AnimatePresence>
  );
}

export default function HUD() {
  const score = useGameStore(s => s.score);
  const coins = useGameStore(s => s.coins);
  const distance = useGameStore(s => s.distance);
  const multiplier = useGameStore(s => s.multiplier);
  const highScore = useGameStore(s => s.highScore);
  const status = useGameStore(s => s.status);

  if (status !== 'playing' && status !== 'paused') return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-start justify-between px-4 pt-4">
        {/* Score + coins */}
        <div className="bg-black/50 backdrop-blur-sm rounded-2xl px-5 py-3 flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">Score</span>
            {multiplier > 1 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-yellow-400 text-black text-xs font-black px-2 py-0.5 rounded-full"
              >
                x{multiplier}
              </motion.span>
            )}
          </div>
          <div className="text-white text-3xl font-black leading-none tracking-tight">
            <AnimatedNumber value={score} />
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="w-4 h-4 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50" />
            <span className="text-yellow-300 font-bold text-sm">
              <AnimatedNumber value={coins} />
            </span>
          </div>
        </div>

        {/* Distance + High Score */}
        <div className="flex flex-col items-end gap-2">
          <div className="bg-black/50 backdrop-blur-sm rounded-2xl px-4 py-2 flex flex-col items-end">
            <span className="text-gray-400 text-xs uppercase tracking-widest">Distance</span>
            <span className="text-white font-bold text-lg">
              {Math.floor(distance)}m
            </span>
          </div>
          <div className="bg-black/30 rounded-xl px-3 py-1">
            <span className="text-gray-500 text-xs">Best: </span>
            <span className="text-gray-300 text-xs font-bold">{Math.floor(highScore).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
