import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Flame, Zap, Trophy, Shield, ArrowRight, Calendar, CheckCircle2, 
  Clock, Activity, Sparkles, Play, ShieldAlert, Award, User, Bot, HelpCircle
} from 'lucide-react';
import { useGamification } from '../context/GamificationContext';
import { Heatmap } from '../components/Heatmap';
import { Leaderboard } from '../components/Leaderboard';
import { DailyRewardBanner } from '../components/DailyRewardBanner';
import { LateNightTimer } from '../components/LateNightTimer';
import { mockDay12Challenge, mockNextAchievement, mockAICoachTip, mockUserProfile } from '../data/mockData';
import { fadeInUp, staggerContainer } from '../animations/variants';

export const DashboardPage = ({ onOpenAchievements }) => {
  const { profile = mockUserProfile, journey = [], toggleStreakFreeze, activityLogs = [], recoverStreakWithShield } = useGamification() || {};

  const safeProfile = { ...mockUserProfile, ...profile };
  const momentumDays = safeProfile.momentumDays || mockUserProfile.momentumDays;

  const isFirstDay = safeProfile.id === 'firstDay' || safeProfile.totalCompletedDays === 0;
  const isMissedDay = safeProfile.missedYesterday || safeProfile.id === 'missedDay';
  const isEmptyProfile = safeProfile.id === 'emptyProfile';

  const completedDays = safeProfile.totalCompletedDays ?? 11;
  const totalDays = safeProfile.totalDays ?? 60;
  const progressPercent = Math.round((completedDays / totalDays) * 100);

  const streak = safeProfile.streak ?? 12;
  const longestStreak = safeProfile.longestStreak ?? 15;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24">
      
      {/* REAL-WORLD EDGE CASE 1: MISSED DAY ALERT */}
      {isMissedDay && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 rounded-3xl bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 border border-rose-500/40 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <ShieldAlert className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white">Streak Protection Triggered! 💔</h3>
              <p className="text-xs text-rose-200 mt-0.5">
                You missed submitting yesterday's challenge. Use a Streak Freeze shield to salvage your streak!
              </p>
            </div>
          </div>

          <button
            onClick={recoverStreakWithShield}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-rose-500 hover:bg-rose-400 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
          >
            <Shield className="w-4 h-4 fill-white" />
            <span>Recover Streak with Shield</span>
          </button>
        </motion.div>
      )}

      {/* REAL-WORLD EDGE CASE 2: FIRST DAY BANNER */}
      {isFirstDay && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-500/40 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px] uppercase">
              <Sparkles className="w-3 h-3" />
              Day 1 Developer Welcome
            </div>
            <h2 className="text-lg font-black text-white">60 Days. 60 Commits. One Stronger Developer.</h2>
            <p className="text-xs text-slate-300">
              Submit 1 GitHub commit + 1 LinkedIn post daily to build recruiter visibility.
            </p>
          </div>

          <Link
            to="/day/12"
            className="px-6 py-3 rounded-full bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg transition-all flex items-center gap-2"
          >
            <span>Begin Day 1 Mission</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      )}

      {/* THOUGHTFUL LATE NIGHT TIMER */}
      <LateNightTimer />

      {/* ① TOP HEADER — "WHERE AM I?" & "WHY SHOULD I CONTINUE?" */}
      <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-4 shadow-xl">
        
        {/* Top Row: User Avatar & Streak Motivator */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={safeProfile.avatar}
              alt={safeProfile.name}
              className="w-12 h-12 rounded-2xl object-cover ring-2 ring-cyan-400 shadow-md"
            />
            <div>
              <h1 className="text-lg font-black text-white tracking-tight">
                {safeProfile.name}
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                {safeProfile.college} • <span className="text-cyan-400 font-bold">Lvl {safeProfile.level}: {safeProfile.levelTitle}</span>
              </p>
            </div>
          </div>

          {/* 🔥 Streak Pill & Motivational Callout */}
          <div className="flex items-center gap-3 bg-orange-500/10 border border-orange-500/30 px-4 py-2 rounded-2xl">
            <Flame className="w-6 h-6 text-orange-500 fill-orange-500 animate-flame shrink-0" />
            <div>
              <div className="text-sm font-black text-white flex items-center gap-1">
                <span>{streak} DAY STREAK</span>
              </div>
              <p className="text-[11px] text-orange-400 font-semibold">
                You're {longestStreak - streak > 0 ? `${longestStreak - streak} days` : '1 day'} away from your longest streak!
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar (Day 12 / 60 - 20%) */}
        <div className="pt-2 space-y-1.5 border-t border-cyan-500/20">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-white flex items-center gap-1.5">
              <span>Day 12 / 60</span>
              <span className="text-slate-400 font-normal">Challenge Progress</span>
            </span>
            <span className="text-cyan-400 font-mono">{progressPercent}%</span>
          </div>

          <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden p-0.5 border border-cyan-500/30">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 rounded-full"
            />
          </div>
        </div>

      </div>

      {/* ② TODAY'S MISSION (THE LARGEST & MOST PROMINENT CARD) */}
      <motion.div
        whileHover={{ scale: 1.008 }}
        className="p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-600 text-white shadow-2xl shadow-indigo-500/30 relative overflow-hidden space-y-6 border border-cyan-400/40"
      >
        {/* Background ambient lighting */}
        <div className="absolute -top-12 -right-12 w-56 h-56 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 relative z-10">
          <div className="flex items-center justify-between">
            <span className="px-3.5 py-1 rounded-full bg-white/20 text-white font-black text-xs uppercase tracking-wider">
              DAY 12 • TODAY'S MISSION
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs shadow-md">
              +100 XP
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {mockDay12Challenge.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-100 opacity-90 line-clamp-2 font-light">
            {mockDay12Challenge.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold pt-1">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10">
              <Clock className="w-3.5 h-3.5 text-cyan-300" />
              ⏱ 90 min
            </span>
            <span className="px-3 py-1 rounded-xl bg-white/10 font-mono">
              ⭐ Intermediate
            </span>
            <span className="px-3 py-1 rounded-xl bg-white/10">
              React & API Integration
            </span>
          </div>
        </div>

        {/* Primary CTA Button */}
        <Link
          to="/day/12"
          className="w-full py-4 rounded-full bg-white text-indigo-950 font-black text-base shadow-2xl hover:bg-cyan-50 transition-all flex items-center justify-center gap-2 group relative z-10"
        >
          <Play className="w-5 h-5 fill-indigo-950 group-hover:translate-x-1 transition-transform" />
          <span>Start Mission →</span>
        </Link>
      </motion.div>

      {/* ③ SIGNATURE FEATURE: "YOUR MOMENTUM" CARD */}
      <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-flame" />
            <h3 className="text-base font-black text-white">Your Momentum</h3>
          </div>
          <span className="text-[11px] font-extrabold uppercase px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Top 18% this week
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          {/* Big Days Stat Counter */}
          <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-center">
            <span className="text-4xl font-black text-orange-500 tracking-tight">{streak}</span>
            <span className="text-xs font-black uppercase text-orange-400 tracking-wider">DAYS STREAK</span>
            <div className="flex gap-1 mt-1">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            </div>
          </div>

          {/* Mon - Sun Checkmarks Grid */}
          <div className="sm:col-span-2 space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Weekly Proof-of-Work Log</span>
            <div className="grid grid-cols-7 gap-1.5">
              {momentumDays.map((m, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-mono text-slate-400">{m.day}</span>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold border transition-all ${
                    m.completed 
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold shadow-sm' 
                      : 'bg-slate-900 text-slate-500 border-slate-800'
                  }`}>
                    {m.completed ? '✓' : '—'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-300 pt-2 border-t border-cyan-500/20">
          🔥 <strong className="text-white">You're in the top 18% of builders this week.</strong> Maintain your daily commit streak to climb global leaderboard podiums!
        </p>
      </div>

      {/* ④ THOUGHTFUL FEATURE: 🧠 AI STUDY COACH */}
      <div className="p-6 rounded-3xl sapphire-glass border border-purple-500/30 space-y-3 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Bot className="w-5 h-5 text-purple-300" />
            </div>
            <h3 className="text-base font-black text-white">{mockAICoachTip.title}</h3>
          </div>
          <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono">
            Context Aware
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light pl-2 border-l-2 border-purple-400">
          "{mockAICoachTip.contextMessage}"
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-purple-500/20">
          <span className="text-[11px] text-slate-400">Targeted for Day 12 API Integration</span>
          <Link
            to="/day/12"
            className="px-4 py-1.5 rounded-full bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1"
          >
            <span>Ask Coach →</span>
          </Link>
        </div>
      </div>

      {/* ⑤ FOCUSED "NEXT ACHIEVEMENT" CARD */}
      <div className="p-6 rounded-3xl sapphire-glass border border-amber-500/30 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-black text-white">🏆 Next Unlock</h3>
          </div>
          <span className="text-xs font-mono font-bold text-amber-400">
            {mockNextAchievement.currentProgress}/{mockNextAchievement.targetProgress} Days
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl border border-amber-500/30 shrink-0">
            {mockNextAchievement.icon}
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-white">{mockNextAchievement.title}</h4>
            <p className="text-xs text-slate-300 font-light">{mockNextAchievement.description}</p>
          </div>
        </div>

        {/* Progress Bar (28/30) */}
        <div className="space-y-1.5">
          <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden p-0.5 border border-amber-500/30">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(mockNextAchievement.currentProgress / mockNextAchievement.targetProgress) * 100}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
            />
          </div>
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-amber-400 font-bold">{mockNextAchievement.daysLeft} more days to unlock.</span>
            <button
              onClick={onOpenAchievements}
              className="text-xs font-extrabold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <span>Keep Going →</span>
            </button>
          </div>
        </div>
      </div>

      {/* DAILY BONUS REWARD */}
      <DailyRewardBanner />

      {/* HEATMAP & GLOBAL LEADERBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Heatmap journey={journey} />
        <Leaderboard />
      </div>

    </div>
  );
};
