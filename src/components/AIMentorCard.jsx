import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, RefreshCw, ChevronRight, MessageSquareCode } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AIMentorCard = ({ streak = 12, longestStreak = 18 }) => {
  const mentorTips = [
    {
      id: 1,
      title: "Streak Milestone Ahead! 🔥",
      message: `You're only ${longestStreak - streak} days away from tying your longest streak of ${longestStreak} days! Keep the momentum burning.`,
      cta: "Solve Today's Challenge",
      link: "/day/12"
    },
    {
      id: 2,
      title: "Badge Unlock Alert 💎",
      message: "Complete today's Day 12 challenge to unlock the coveted 'Glassmorphic Pioneer' achievement badge!",
      cta: "View Day 12",
      link: "/day/12"
    },
    {
      id: 3,
      title: "Design Pro Tip 🎨",
      message: "Apple uses 44px+ minimum touch targets and spring physics (stiffness: 400, damping: 25) for responsive tactile UI components.",
      cta: "Try Micro-Interaction",
      link: "/day/12"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTip = () => {
    setCurrentIndex((prev) => (prev + 1) % mentorTips.length);
  };

  const currentTip = mentorTips[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-3xl bg-gradient-to-r from-indigo-900/90 via-slate-900 to-purple-950 text-white border border-indigo-500/30 shadow-xl relative overflow-hidden group"
    >
      {/* Background ambient lighting */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-pink-500/20 transition-all duration-700" />
      
      <div className="flex items-start justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3">
          {/* AI Mascot Avatar */}
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 ring-2 ring-white/20">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 rounded-full ring-2 ring-slate-900">
              <Sparkles className="w-2.5 h-2.5 text-white" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300">ABTalks AI Mentor</h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-mono">v2.4</span>
            </div>
            <p className="text-sm font-semibold text-white mt-0.5">{currentTip.title}</p>
          </div>
        </div>

        <motion.button
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.4 }}
          onClick={nextTip}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          title="Next AI Insight"
        >
          <RefreshCw className="w-4 h-4" />
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={currentTip.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          className="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed relative z-10 pl-1 border-l-2 border-indigo-400/60"
        >
          "{currentTip.message}"
        </motion.p>
      </AnimatePresence>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10 relative z-10">
        <span className="text-[11px] text-slate-400 font-medium">Tip {currentIndex + 1} of {mentorTips.length}</span>
        <Link
          to={currentTip.link}
          className="inline-flex items-center gap-1 text-xs font-bold text-indigo-300 hover:text-indigo-200 transition-colors group-hover:translate-x-1 duration-200"
        >
          <span>{currentTip.cta}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
};
