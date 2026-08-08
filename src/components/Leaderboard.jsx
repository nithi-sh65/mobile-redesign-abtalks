import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Flame, Zap, Shield } from 'lucide-react';
import { mockLeaderboard } from '../data/mockData';

export const Leaderboard = () => {
  return (
    <div className="p-5 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-500">
            <Trophy className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Global Leaderboard</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Weekly XP & Streak Rankings</p>
          </div>
        </div>

        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          Season 4
        </span>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-3 gap-2 pt-2 pb-1">
        {mockLeaderboard.slice(0, 3).map((user) => {
          const isFirst = user.rank === 1;
          const isSecond = user.rank === 2;
          const isThird = user.rank === 3;

          return (
            <motion.div
              key={user.rank}
              whileHover={{ y: -4 }}
              className={`p-3 rounded-2xl flex flex-col items-center text-center relative border transition-all ${
                isFirst
                  ? 'bg-gradient-to-b from-amber-500/15 via-amber-500/5 to-transparent border-amber-500/40 shadow-lg shadow-amber-500/10'
                  : isSecond
                  ? 'bg-gradient-to-b from-slate-300/20 via-slate-300/5 to-transparent border-slate-300/40 dark:border-slate-700/40'
                  : 'bg-gradient-to-b from-orange-500/15 via-orange-500/5 to-transparent border-orange-500/30'
              }`}
            >
              {/* Crown Icon for #1 */}
              {isFirst && (
                <div className="absolute -top-3 text-amber-500 animate-bounce">
                  <Crown className="w-5 h-5 fill-amber-400" />
                </div>
              )}

              <div className="relative mt-1">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className={`w-10 h-10 rounded-full object-cover ring-2 ${
                    isFirst ? 'ring-amber-400' : isSecond ? 'ring-slate-300 dark:ring-slate-600' : 'ring-orange-400'
                  }`}
                />
                <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center text-white ${
                  isFirst ? 'bg-amber-500' : isSecond ? 'bg-slate-400' : 'bg-orange-500'
                }`}>
                  #{user.rank}
                </span>
              </div>

              <h4 className="mt-2 text-xs font-bold text-slate-900 dark:text-white truncate w-full">
                {user.name}
              </h4>
              
              <div className="mt-1 flex items-center gap-1 text-[11px] font-extrabold text-amber-500">
                <Zap className="w-3 h-3 fill-amber-400" />
                <span>{user.xp} XP</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* List view for items 4 and below + active user highlight */}
      <div className="space-y-2 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
        {mockLeaderboard.map((user) => (
          <div
            key={user.rank}
            className={`p-2.5 rounded-2xl flex items-center justify-between text-xs transition-all ${
              user.isCurrentUser
                ? 'bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/40 shadow-sm'
                : 'bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/40'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`w-5 font-bold text-center ${user.rank <= 3 ? 'text-amber-500 font-extrabold' : 'text-slate-400'}`}>
                {user.rank}
              </span>
              
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-300 dark:ring-slate-700"
              />

              <div>
                <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span>{user.name}</span>
                  {user.isCurrentUser && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500 text-white font-extrabold">YOU</span>
                  )}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">{user.badge}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-0.5 text-orange-500 font-bold text-[11px]">
                <Flame className="w-3 h-3 fill-orange-500" />
                {user.streak}d
              </span>
              <span className="flex items-center gap-0.5 text-amber-500 font-bold text-[11px]">
                <Zap className="w-3 h-3 fill-amber-500" />
                {user.xp}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
