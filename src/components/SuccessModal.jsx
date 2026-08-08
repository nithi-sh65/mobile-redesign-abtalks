import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Trophy, Flame, Zap, CheckCircle2, ArrowRight, Share2, ExternalLink } from 'lucide-react';
import { useGamification } from '../context/GamificationContext';

export const SuccessModal = () => {
  const { showCelebration, celebrationData, closeCelebration } = useGamification();

  useEffect(() => {
    if (showCelebration) {
      // Trigger canvas-confetti fireworks
      const count = 200;
      const defaults = {
        origin: { y: 0.7 }
      };

      function fire(particleRatio, opts) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        });
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
      });
      fire(0.2, {
        spread: 60,
      });
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 45,
      });
    }
  }, [showCelebration]);

  if (!showCelebration || !celebrationData) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 30 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl border border-indigo-500/40 text-center relative overflow-hidden"
        >
          {/* Ambient Top Glow */}
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-indigo-500/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-pink-500/30 rounded-full blur-3xl" />

          {/* Celebration Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/40 ring-4 ring-white/20 relative z-10"
          >
            <Trophy className="w-10 h-10 animate-pulse" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-2xl font-black text-slate-900 dark:text-white tracking-tight"
          >
            Day {celebrationData.day} Completed! 🎉
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1"
          >
            Phenomenal work! Your submission has been verified and registered to the global timeline.
          </motion.p>

          {/* Stat Boost Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 gap-3 my-6 relative z-10"
          >
            <div className="p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/30 flex flex-col items-center">
              <div className="flex items-center gap-1 text-amber-500 text-lg font-black">
                <Zap className="w-5 h-5 fill-amber-500" />
                <span>+{celebrationData.xpEarned} XP</span>
              </div>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider mt-0.5">
                XP Boosted
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-orange-500/10 dark:bg-orange-500/20 border border-orange-500/30 flex flex-col items-center">
              <div className="flex items-center gap-1 text-orange-500 text-lg font-black">
                <Flame className="w-5 h-5 fill-orange-500 animate-flame" />
                <span>{celebrationData.newStreak} Days</span>
              </div>
              <span className="text-[10px] text-orange-600 dark:text-orange-400 font-bold uppercase tracking-wider mt-0.5">
                Active Streak
              </span>
            </div>
          </motion.div>

          {/* Submission links recap */}
          {(celebrationData.repoUrl || celebrationData.linkedinUrl) && (
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900/60 text-left text-xs space-y-1 mb-6 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Proof of Work Logged</span>
              {celebrationData.repoUrl && (
                <p className="truncate text-indigo-500 font-mono flex items-center gap-1">
                  <ExternalLink className="w-3 h-3 shrink-0" />
                  <span>{celebrationData.repoUrl}</span>
                </p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2 relative z-10">
            <button
              onClick={closeCelebration}
              className="w-full py-3 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/30 hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <span>Continue Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
