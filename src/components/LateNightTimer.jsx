import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Clock, Flame, AlertCircle } from 'lucide-react';

export const LateNightTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);

      const diff = midnight - now;
      if (diff > 0) {
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft({ hours, minutes, seconds });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTwoDigits = (num) => String(num).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-500/30 shadow-lg flex items-center justify-between gap-3 relative overflow-hidden"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30">
          <Moon className="w-5 h-5 text-indigo-300 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-white">Late-Night Study Mode 🌙</span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
              IST Cutoff
            </span>
          </div>
          <p className="text-[11px] text-slate-300 mt-0.5">
            Time remaining to submit today's GitHub & LinkedIn proof of work:
          </p>
        </div>
      </div>

      {/* Countdown Timer Badge */}
      <div className="flex items-center gap-1 font-mono text-sm font-black text-amber-400 bg-black/40 px-3 py-1.5 rounded-2xl border border-amber-500/30 shrink-0">
        <Clock className="w-3.5 h-3.5 text-amber-400 animate-spin" />
        <span>
          {formatTwoDigits(timeLeft.hours)}h {formatTwoDigits(timeLeft.minutes)}m {formatTwoDigits(timeLeft.seconds)}s
        </span>
      </div>
    </motion.div>
  );
};
