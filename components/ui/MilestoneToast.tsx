'use client';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

export default function MilestoneToast() {
  const milestoneMessage = useGameStore(s => s.milestoneMessage);
  const showMilestone = useGameStore(s => s.showMilestone);

  useEffect(() => {
    if (!milestoneMessage) return;
    const timer = setTimeout(() => {
      showMilestone(null);
    }, 1800);
    return () => clearTimeout(timer);
  }, [milestoneMessage, showMilestone]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
      <AnimatePresence>
        {milestoneMessage && (
          <motion.div
            key={milestoneMessage}
            initial={{ scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex flex-col items-center gap-2"
          >
            <motion.p
              animate={{ opacity: [1, 0.8, 1] }}
              transition={{ repeat: Infinity, duration: 0.4 }}
              className="text-5xl font-black text-white tracking-tight"
              style={{
                textShadow: '0 0 30px rgba(251,146,60,1), 0 0 60px rgba(251,146,60,0.5), 0 4px 12px rgba(0,0,0,0.8)',
              }}
            >
              {milestoneMessage}
            </motion.p>
            <p
              className="text-orange-400 text-lg font-bold uppercase tracking-widest"
              style={{ textShadow: '0 0 16px rgba(251,146,60,0.8)' }}
            >
              Milestone!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
