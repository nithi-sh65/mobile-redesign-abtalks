import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Trophy, Flame, Zap, CheckCircle2, ArrowRight, Award } from 'lucide-react';
import { useGamification } from '../context/GamificationContext';

export const SuccessModal = () => {
  const { showCelebration, celebrationData, closeCelebration } = useGamification();

  useEffect(() => {
    if (showCelebration) {
      const count = 200;
      const defaults = { origin: { y: 0.65 } };

      function fire(particleRatio, opts) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        });
      }

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    }
  }, [showCelebration]);

  if (!showCelebration || !celebrationData) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 30 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="w-full max-w-md sapphire-glass rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden border border-cyan-400/40 shadow-2xl sapphire-glow"
        >
          {/* Ambient Glows */}
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Trophy Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-pink-500 flex items-center justify-center text-slate-950 shadow-xl shadow-cyan-500/40 ring-4 ring-cyan-400/30 relative z-10"
          >
            <Trophy className="w-10 h-10 animate-pulse" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-2xl sm:text-3xl font-black text-white tracking-tight"
          >
            🎉 MISSION COMPLETE!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs sm:text-sm text-cyan-300 font-extrabold mt-1 uppercase tracking-wider"
          >
            Day {celebrationData.day} completed.
          </motion.p>

          {/* Reward Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-2.5 my-6 text-left relative z-10"
          >
            {/* Streak continuation */}
            <div className="p-3.5 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-flame" />
                <div>
                  <span className="text-xs font-black text-white block">🔥 Your streak continues</span>
                  <span className="text-[11px] font-mono text-orange-400">12 → {celebrationData.newStreak} days</span>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 text-orange-400" />
            </div>

            {/* XP Boost */}
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
                <span className="text-xs font-black text-white">+{celebrationData.xpEarned || 100} XP Boost</span>
              </div>
              <span className="text-xs font-mono font-bold text-amber-400">UNLOCKED</span>
            </div>

            {/* Achievement Unlocked */}
            <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-indigo-400" />
                <div>
                  <span className="text-[10px] text-indigo-300 font-extrabold uppercase block">🏆 New Achievement Unlocked</span>
                  <span className="text-xs font-black text-white">"Consistent Builder"</span>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            </div>
          </motion.div>

          {/* Action Button */}
          <div className="relative z-10">
            <button
              onClick={closeCelebration}
              className="w-full py-4 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2 uppercase tracking-wide"
            >
              <span>Continue to Day 13 →</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
