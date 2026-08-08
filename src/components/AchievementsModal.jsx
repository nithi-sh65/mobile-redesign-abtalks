import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, CheckCircle2, Lock, Sparkles, ShieldCheck } from 'lucide-react';
import { useGamification } from '../context/GamificationContext';

export const AchievementsModal = ({ isOpen, onClose }) => {
  const { achievements } = useGamification();

  if (!isOpen) return null;

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-xl glass-panel rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[85vh] flex flex-col relative overflow-hidden"
        >
          {/* Top Decorative Background Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />
          
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-slate-800/80 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Achievements Gallery</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {unlockedCount} of {achievements.length} Badges Unlocked
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Unlocked Progress Bar */}
          <div className="my-4 space-y-1 relative z-10">
            <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span>Collection Progress</span>
              <span>{Math.round((unlockedCount / achievements.length) * 100)}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
              />
            </div>
          </div>

          {/* Badges Grid */}
          <div className="overflow-y-auto pr-1 space-y-3 flex-1 relative z-10 my-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                    item.unlocked
                      ? 'bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border-indigo-500/30 dark:border-indigo-500/30'
                      : 'bg-slate-100/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                    item.unlocked ? 'bg-white dark:bg-slate-800 shadow-md ring-2 ring-indigo-500/30' : 'bg-slate-200 dark:bg-slate-800 grayscale'
                  }`}>
                    {item.icon}
                  </div>

                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.title}</h4>
                      {item.unlocked ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-tight">
                      {item.description}
                    </p>
                    {item.unlocked && (
                      <span className="inline-block text-[10px] text-indigo-500 dark:text-indigo-400 font-medium">
                        Unlocked {item.unlockedAt}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow-lg hover:opacity-90 transition-opacity"
            >
              Close Gallery
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
