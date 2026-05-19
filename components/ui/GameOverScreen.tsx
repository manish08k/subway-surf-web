'use client';
import { useEffect, useRef } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

function CountUp({ target, duration = 1.5 }: { target: number; duration?: number }) {
  const motionVal = useMotionValue(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const controls = animate(motionVal, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.floor(v).toLocaleString();
      },
    });
    return controls.stop;
  }, [target, duration, motionVal]);

  return <span ref={ref}>0</span>;
}

export default function GameOverScreen() {
  const score = useGameStore(s => s.score);
  const coins = useGameStore(s => s.coins);
  const distance = useGameStore(s => s.distance);
  const highScore = useGameStore(s => s.highScore);
  const restartGame = useGameStore(s => s.restartGame);
  const startGame = useGameStore(s => s.startGame);

  const isNewHighScore = score >= highScore && score > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-20 flex items-end justify-center bg-black/70 backdrop-blur-sm pb-0"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200, delay: 0.1 }}
        className="w-full max-w-md bg-gray-900 rounded-t-3xl px-8 pt-8 pb-12 flex flex-col items-center gap-6"
        style={{ boxShadow: '0 -20px 60px rgba(0,0,0,0.6)' }}
      >
        {/* Game Over title */}
        <motion.h2
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
          className="text-4xl font-black text-red-500 tracking-tight"
          style={{ textShadow: '0 0 30px rgba(239,68,68,0.7)' }}
        >
          GAME OVER
        </motion.h2>

        {/* New high score badge */}
        {isNewHighScore && (
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 400 }}
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="bg-yellow-400 text-black font-black text-sm px-4 py-2 rounded-full uppercase tracking-widest"
              style={{ boxShadow: '0 0 20px rgba(234,179,8,0.8)' }}
            >
              🏆 New High Score!
            </motion.div>
          </motion.div>
        )}

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full bg-black/40 rounded-2xl p-5 flex flex-col gap-4"
        >
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <span className="text-gray-400 text-sm uppercase tracking-wider">Score</span>
            <span className="text-white text-3xl font-black">
              <CountUp target={score} />
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm uppercase tracking-wider">Coins</span>
            <span className="text-yellow-400 font-bold text-xl">
              <CountUp target={coins} duration={1.2} />
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm uppercase tracking-wider">Distance</span>
            <span className="text-blue-400 font-bold text-xl">
              <CountUp target={Math.floor(distance)} duration={1} />m
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-white/10">
            <span className="text-gray-500 text-sm uppercase tracking-wider">Best</span>
            <span className="text-gray-300 font-bold">{Math.floor(highScore).toLocaleString()}</span>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full flex flex-col gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={restartGame}
            className="w-full py-4 rounded-2xl font-black text-xl text-white cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #f97316, #eab308)',
              boxShadow: '0 4px 20px rgba(249,115,22,0.4)',
            }}
          >
            PLAY AGAIN
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => useGameStore.setState({ status: 'menu' })}
            className="w-full py-4 rounded-2xl font-bold text-lg text-white/70 border border-white/20 cursor-pointer bg-white/5"
          >
            Main Menu
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
