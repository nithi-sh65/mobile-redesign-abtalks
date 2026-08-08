import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Flame } from 'lucide-react';

export const Heatmap = ({ journey = [] }) => {
  // 60 days structured into 10 columns of 6 days each
  const totalDays = 60;
  const daysGrid = Array.from({ length: totalDays }, (_, i) => {
    const dayNum = i + 1;
    const item = journey.find(j => j.day === dayNum);
    return {
      day: dayNum,
      status: item ? item.status : (dayNum <= 11 ? 'completed' : dayNum === 12 ? 'current' : 'locked'),
      title: item ? item.title : `Day ${dayNum}`
    };
  });

  return (
    <div className="p-5 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">60-Day Activity Heatmap</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">GitHub-style submission frequency</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-200 dark:bg-slate-800 inline-block" />
            Locked
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 animate-pulse inline-block" />
            Current
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
            Completed
          </span>
        </div>
      </div>

      {/* Grid view */}
      <div className="overflow-x-auto pb-1">
        <div className="grid grid-rows-6 grid-flow-col gap-1.5 min-w-[340px]">
          {daysGrid.map((cell) => {
            let bgClass = "bg-slate-200 dark:bg-slate-800/70 border-transparent";
            if (cell.status === 'completed') {
              bgClass = "bg-emerald-500 hover:bg-emerald-400 text-white shadow-sm shadow-emerald-500/30";
            } else if (cell.status === 'current') {
              bgClass = "bg-indigo-600 dark:bg-indigo-500 ring-2 ring-indigo-400 animate-pulse text-white";
            }

            return (
              <motion.div
                key={cell.day}
                whileHover={{ scale: 1.25, zIndex: 10 }}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-[10px] font-bold cursor-pointer transition-all ${bgClass}`}
                title={`Day ${cell.day}: ${cell.status}`}
              >
                {cell.status === 'completed' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                ) : (
                  <span>{cell.day}</span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 dark:border-slate-800/60 text-xs">
        <div className="flex items-center gap-1.5 text-orange-500 font-bold">
          <Flame className="w-4 h-4 animate-flame" />
          <span>Active Streak: 12 Days</span>
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">11/60 Days Finished</span>
      </div>
    </div>
  );
};
