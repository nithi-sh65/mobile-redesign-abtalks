import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Zap, CheckCircle2, Sparkles } from 'lucide-react';
import { useGamification } from '../context/GamificationContext';

export const DailyRewardBanner = () => {
  const { dailyRewardClaimed, claimDailyReward } = useGamification();

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className={`p-4 sm:p-5 rounded-3xl border transition-all flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden ${
        dailyRewardClaimed
          ? 'bg-slate-100/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800'
          : 'bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 border-amber-500/40 shadow-lg shadow-amber-500/10'
      }`}
    >
      {!dailyRewardClaimed && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none animate-pulse" />
      )}

      <div className="flex items-center gap-3.5 text-center sm:text-left">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 shadow-md ${
          dailyRewardClaimed
            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400'
            : 'bg-gradient-to-tr from-amber-500 to-orange-500 text-white animate-bounce'
        }`}>
          <Gift className="w-6 h-6" />
        </div>

        <div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {dailyRewardClaimed ? "Daily Bonus Claimed!" : "Daily Reward Available 🎉"}
            </h4>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-500/20 text-amber-600 dark:text-amber-400">
              +50 XP
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {dailyRewardClaimed 
              ? "Come back tomorrow for another +50 XP bonus boost!"
              : "Claim your daily login reward to speed up level progression."}
          </p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: dailyRewardClaimed ? 1 : 1.05 }}
        whileTap={{ scale: dailyRewardClaimed ? 1 : 0.95 }}
        onClick={claimDailyReward}
        disabled={dailyRewardClaimed}
        className={`w-full sm:w-auto px-6 py-2.5 rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all ${
          dailyRewardClaimed
            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-300 dark:border-slate-700'
            : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-orange-500/25 hover:brightness-110'
        }`}
      >
        {dailyRewardClaimed ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Claimed</span>
          </>
        ) : (
          <>
            <Zap className="w-4 h-4 fill-white" />
            <span>Claim +50 XP</span>
          </>
        )}
      </motion.button>
    </motion.div>
  );
};
