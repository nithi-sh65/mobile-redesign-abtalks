import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Flame, Zap, Trophy, Shield, ArrowRight, Calendar, CheckCircle2, 
  Clock, Activity, Sparkles, AlertCircle, Play, ShieldAlert, Award, User, RefreshCw
} from 'lucide-react';
import { useGamification } from '../context/GamificationContext';
import { ProgressRing } from '../components/ProgressRing';
import { AIMentorCard } from '../components/AIMentorCard';
import { Heatmap } from '../components/Heatmap';
import { Leaderboard } from '../components/Leaderboard';
import { DailyRewardBanner } from '../components/DailyRewardBanner';
import { LateNightTimer } from '../components/LateNightTimer';
import { mockDay12Challenge } from '../data/mockData';
import { fadeInUp, staggerContainer } from '../animations/variants';

export const DashboardPage = ({ onOpenAchievements }) => {
  const { profile, journey, toggleStreakFreeze, activityLogs, recoverStreakWithShield } = useGamification();

  const isFirstDay = profile.id === 'firstDay' || profile.totalCompletedDays === 0;
  const isMissedDay = profile.missedYesterday || profile.id === 'missedDay';
  const isEmptyProfile = profile.id === 'emptyProfile';

  const currentProgress = (profile.totalCompletedDays / profile.totalDays) * 100;
  const weeklyPercent = (profile.weeklyProgress / profile.weeklyGoal) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24">
      
      {/* REAL-WORLD EDGE CASE 1: MISSED DAY RECOVERY ALERT */}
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
                You missed submitting yesterday's challenge. Activate a Streak Freeze shield to salvage your streak!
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

      {/* REAL-WORLD EDGE CASE 2: FIRST DAY ONBOARDING BANNER */}
      {isFirstDay && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-500/40 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold text-[10px] uppercase">
              <Sparkles className="w-3 h-3" />
              Day 1 Explorer Welcome
            </div>
            <h2 className="text-lg font-black text-white">Start Your 60-Day Public Streak Today!</h2>
            <p className="text-xs text-slate-300">
              Submit 1 GitHub commit + 1 LinkedIn breakdown daily to build recruiter visibility.
            </p>
          </div>

          <Link
            to="/day/12"
            className="px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg transition-all flex items-center gap-2"
          >
            <span>Begin Day 1 Challenge</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      )}

      {/* REAL-WORLD EDGE CASE 3: EMPTY PROFILE BANNER */}
      {isEmptyProfile && (
        <div className="p-5 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-amber-500 shrink-0" />
            <span><strong>Profile Unverified:</strong> Please select your college & track to rank on global leaderboards.</span>
          </div>
          <button className="px-4 py-1.5 rounded-full bg-amber-500 text-slate-950 font-bold text-[11px]">
            Edit Profile
          </button>
        </div>
      )}

      {/* THOUGHTFUL FEATURE: LATE NIGHT TIMER */}
      <LateNightTimer />

      {/* TOP SECTION: WELCOME & AVATAR */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-14 h-14 rounded-2xl object-cover ring-2 ring-indigo-500/50 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Welcome back, {profile.name} 👋
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              {profile.college} • <span className="text-indigo-500 font-bold">Level {profile.level}: {profile.levelTitle}</span>
            </p>
          </div>
        </div>

        {/* Streak Freeze Control Badge */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleStreakFreeze}
            className={`px-4 py-2 rounded-2xl border text-xs font-bold flex items-center gap-2 shadow-sm transition-all ${
              profile.streakFreezeActive
                ? 'bg-blue-500/10 border-blue-500/40 text-blue-600 dark:text-blue-400'
                : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500'
            }`}
          >
            <Shield className={`w-4 h-4 ${profile.streakFreezeActive ? 'text-blue-500 fill-blue-500' : 'text-slate-400'}`} />
            <span>Streak Freeze ({profile.streakFreezeCount})</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded font-mono ${profile.streakFreezeActive ? 'bg-blue-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>
              {profile.streakFreezeActive ? 'ACTIVE' : 'OFF'}
            </span>
          </motion.button>
        </div>
      </div>

      {/* STATS & PROGRESS GRID */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {/* Streak Card */}
        <motion.div variants={fadeInUp} className="p-5 rounded-3xl glass-card border border-orange-500/30 dark:border-orange-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-500">Current Streak</span>
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500 animate-flame" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{profile.streak}</span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 ml-1.5">Days</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Longest: {profile.longestStreak} days</p>
        </motion.div>

        {/* XP Card */}
        <motion.div variants={fadeInUp} className="p-5 rounded-3xl glass-card border border-amber-500/30 dark:border-amber-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-500">Total XP</span>
            <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{profile.xp}</span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 ml-1.5">XP</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Next Level: {profile.xpToNextLevel} XP</p>
        </motion.div>

        {/* Level Card */}
        <motion.div variants={fadeInUp} className="p-5 rounded-3xl glass-card border border-indigo-500/30 dark:border-indigo-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">Current Level</span>
            <Trophy className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="mt-3">
            <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Lvl {profile.level}</span>
          </div>
          <p className="text-[11px] text-indigo-500 dark:text-indigo-400 font-bold truncate mt-1">{profile.levelTitle}</p>
        </motion.div>

        {/* Overall Progress Ring Card */}
        <motion.div variants={fadeInUp} className="p-4 rounded-3xl glass-card border border-purple-500/30 dark:border-purple-500/20 col-span-2 sm:col-span-1 flex items-center justify-center">
          <ProgressRing progress={currentProgress} size={110} strokeWidth={9} subLabel={`${profile.totalCompletedDays} of 60 Days`} />
        </motion.div>
      </motion.div>

      {/* TODAY'S CHALLENGE HERO CARD */}
      <motion.div
        whileHover={{ scale: 1.005 }}
        className="p-6 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-xl relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 text-white font-extrabold text-[10px] uppercase tracking-wider">
              Today's Task • Day 12
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black text-[10px]">
              +150 XP
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
            {mockDay12Challenge.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-100 opacity-90 line-clamp-2">
            {mockDay12Challenge.subtitle}
          </p>

          <div className="flex items-center gap-4 text-xs font-semibold pt-1">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {mockDay12Challenge.estimatedTime}
            </span>
            <span>•</span>
            <span className="px-2 py-0.5 rounded bg-white/10 font-mono text-[11px]">
              Difficulty: {mockDay12Challenge.difficulty}
            </span>
          </div>
        </div>

        <Link
          to="/day/12"
          className="w-full md:w-auto px-8 py-4 rounded-full bg-white text-indigo-600 font-extrabold text-sm shadow-2xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2 shrink-0 group relative z-10"
        >
          <Play className="w-4 h-4 fill-indigo-600 group-hover:translate-x-0.5 transition-transform" />
          <span>Start Day 12 Task</span>
        </Link>
      </motion.div>

      {/* AI MENTOR CARD & DAILY REWARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <AIMentorCard streak={profile.streak} longestStreak={profile.longestStreak} />
        </div>
        <div>
          <DailyRewardBanner />
        </div>
      </div>

      {/* HEATMAP & LEADERBOARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Heatmap journey={journey} />
        <Leaderboard />
      </div>

      {/* WEEKLY GOAL & RECENT ACTIVITY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Weekly Goal Tracker */}
        <div className="p-5 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Weekly Goal</h3>
            <span className="text-xs font-mono font-bold text-indigo-500">{profile.weeklyProgress}/{profile.weeklyGoal} Days</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">Target 5 completed challenges per week to keep streak active.</p>

          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${weeklyPercent}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
            />
          </div>

          <p className="text-[11px] text-emerald-500 font-semibold pt-1">
            🎯 {profile.weeklyGoal - profile.weeklyProgress > 0 ? `${profile.weeklyGoal - profile.weeklyProgress} more day to reach weekly target!` : 'Weekly Goal Achieved!'}
          </p>
        </div>

        {/* Recent Activity Log */}
        <div className="md:col-span-2 p-5 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-indigo-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Activity</h3>
            </div>
            <button onClick={onOpenAchievements} className="text-xs font-bold text-indigo-500 hover:text-indigo-600 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>Achievements</span>
            </button>
          </div>

          <div className="space-y-2">
            {activityLogs.slice(0, 3).map((log) => (
              <div key={log.id} className="p-2.5 rounded-2xl bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{log.icon || '✅'}</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{log.text}</span>
                </div>
                <div className="flex items-center gap-2">
                  {log.xp && <span className="font-bold text-amber-500 text-[11px]">{log.xp}</span>}
                  <span className="text-[10px] text-slate-400">{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
