'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

export default function MainMenu() {
  const startGame = useGameStore(s => s.startGame);
  const highScore = useGameStore(s => s.highScore);

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/75 backdrop-blur-sm">
      {/* Animated background grid lines */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent w-full"
            style={{ top: `${i * 10}%` }}
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-orange-400 to-transparent h-full"
            style={{ left: `${i * 10}%` }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-col items-center gap-8 px-6"
      >
        {/* Title */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-center"
        >
          <h1
            className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter"
            style={{ textShadow: '0 0 40px rgba(251,146,60,0.8), 0 4px 20px rgba(0,0,0,0.8)' }}
          >
            SUBWAY
          </h1>
          <h1
            className="text-6xl md:text-8xl font-black leading-none tracking-tighter"
            style={{
              background: 'linear-gradient(135deg, #fb923c, #fbbf24)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 20px rgba(251,146,60,0.6))',
            }}
          >
            RUSH
          </h1>
        </motion.div>

        {/* High score */}
        {highScore > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-yellow-400/20 border border-yellow-400/40 rounded-2xl px-6 py-3 text-center"
          >
            <p className="text-yellow-400/70 text-xs uppercase tracking-widest mb-1">Best Score</p>
            <p className="text-yellow-300 text-2xl font-black">{Math.floor(highScore).toLocaleString()}</p>
          </motion.div>
        )}

        {/* Play button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={startGame}
          className="relative px-14 py-5 rounded-full font-black text-2xl text-white tracking-wide overflow-hidden cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #f97316, #eab308)',
            boxShadow: '0 0 40px rgba(249,115,22,0.5), 0 8px 32px rgba(0,0,0,0.4)',
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          >
            TAP TO PLAY
          </motion.span>
        </motion.button>

        {/* Controls hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <p className="text-white/40 text-xs uppercase tracking-widest">Controls</p>
          <div className="flex gap-6 text-white/50 text-sm">
            <div className="flex flex-col items-center gap-1">
              <div className="flex gap-1">
                <kbd className="bg-white/10 border border-white/20 rounded px-2 py-1 text-xs font-mono">←</kbd>
                <kbd className="bg-white/10 border border-white/20 rounded px-2 py-1 text-xs font-mono">→</kbd>
              </div>
              <span className="text-xs">Switch Lane</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <kbd className="bg-white/10 border border-white/20 rounded px-2 py-1 text-xs font-mono">↑ / Space</kbd>
              <span className="text-xs">Jump</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <kbd className="bg-white/10 border border-white/20 rounded px-2 py-1 text-xs font-mono">↓</kbd>
              <span className="text-xs">Roll</span>
            </div>
          </div>
          <p className="text-white/30 text-xs mt-1">or swipe on mobile</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
