import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, Flame, Zap, ArrowRight, CheckCircle2, ShieldCheck, 
  Code, Layout, Trophy, Users, Star, ChevronRight, Compass, Target
} from 'lucide-react';
import { FAQAccordion } from '../components/FAQAccordion';
import { TiltCard3D } from '../components/TiltCard3D';
import { mockJourneyTimeline, mockTestimonials } from '../data/mockData';
import { fadeInUp, staggerContainer, cardHover } from '../animations/variants';

export const LandingPage = ({ onOpenAchievements }) => {
  return (
    <div className="min-h-screen space-y-16 sm:space-y-28 pb-24 overflow-hidden relative">
      
      {/* HERO SECTION */}
      <section className="relative pt-8 sm:pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        
        {/* Ambient Sapphire Glows */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-40 right-10 w-80 h-80 bg-purple-500/15 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto space-y-6"
        >
          {/* Top Pill Badge */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full sapphire-glass border border-cyan-500/40 text-cyan-400 text-xs font-black tracking-widest uppercase sapphire-glow">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>ABTALKS 60-DAY DEV CHALLENGE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          </motion.div>

          {/* Main Emotional Headline */}
          <motion.h1 
            variants={fadeInUp}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08]"
          >
            60 days.<br />
            60 commits.<br />
            <span className="gradient-text font-serif italic">One stronger developer.</span>
          </motion.h1>

          {/* Emotional Subtitle */}
          <motion.p 
            variants={fadeInUp}
            className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Build every day. Show your work. Build proof recruiters can see.
          </motion.p>

          {/* Primary CTA Button */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 tracking-wide"
            >
              <span>Start Your 60-Day Journey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/day/12"
              className="w-full sm:w-auto px-8 py-4 rounded-full sapphire-glass hover:bg-slate-900 text-white font-bold text-sm border border-cyan-500/30 transition-all flex items-center justify-center gap-2"
            >
              <span>View Day 12 Mission</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </Link>
          </motion.div>

          {/* Key Stat Badges */}
          <motion.div variants={fadeInUp} className="pt-4 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl sapphire-glass border border-orange-500/30">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-flame" />
              <span>12-Day Public Streak</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl sapphire-glass border border-amber-500/30">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>GitHub + LinkedIn Proof</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl sapphire-glass border border-cyan-500/30">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Free Forever for Students</span>
            </div>
          </motion.div>

        </motion.div>

        {/* HERO 3D TILT SHOWCASE MOCKUP */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 relative max-w-4xl mx-auto"
        >
          <TiltCard3D className="rounded-3xl sapphire-glass border border-cyan-500/30 shadow-2xl sapphire-glow p-5 sm:p-7 text-left">
            <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                <span className="ml-3 text-xs font-mono text-cyan-300/80">abtalks-mobile-first.app</span>
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                390px Mobile Viewport
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-slate-900/80 to-transparent border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-cyan-400">Day 12 Mission</span>
                  <Flame className="w-4 h-4 text-orange-500 animate-flame" />
                </div>
                <h4 className="text-sm font-bold text-white">Weather Dashboard</h4>
                <p className="text-xs text-slate-300">⏱ 90 min • ⭐ Intermediate</p>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 via-slate-900/80 to-transparent border border-purple-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-purple-400">Momentum</span>
                  <Trophy className="w-4 h-4 text-amber-400" />
                </div>
                <h4 className="text-sm font-bold text-white">12 Days Active</h4>
                <p className="text-xs text-slate-300">Top 18% among college builders</p>
              </div>

              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-slate-900/80 to-transparent border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-emerald-400">Proof of Work</span>
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <h4 className="text-sm font-bold text-white">GitHub + LinkedIn</h4>
                <p className="text-xs text-slate-300">Public commit proof verification</p>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-400">3 Steps to Consistency</span>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            How ABTalks Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto font-light">
            Designed for Indian college students coding late at night after classes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-black text-lg">1</div>
            <h3 className="text-base font-bold text-white">Read Today's Mission</h3>
            <p className="text-xs text-slate-300 leading-relaxed">Bite-sized daily project instructions tailored for intermediate skill progression.</p>
          </div>

          <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-black text-lg">2</div>
            <h3 className="text-base font-bold text-white">Build & Commit Code</h3>
            <p className="text-xs text-slate-300 leading-relaxed">Push code to your GitHub repo and document your learning breakdown.</p>
          </div>

          <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center font-black text-lg">3</div>
            <h3 className="text-base font-bold text-white">Submit Proof & Build Streak</h3>
            <p className="text-xs text-slate-300 leading-relaxed">Submit GitHub repo link + LinkedIn post URL to lock in your daily streak fire.</p>
          </div>
        </div>
      </section>

      {/* 60-DAY JOURNEY TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Curriculum Roadmap</span>
              <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                60-Day Skill Pathway
              </h2>
            </div>
            <Link
              to="/dashboard"
              className="text-xs font-extrabold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 uppercase tracking-wider"
            >
              <span>Explore Dashboard</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockJourneyTimeline.slice(0, 6).map((item) => (
              <div
                key={item.day}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                  item.day === 12
                    ? 'bg-cyan-500/15 border-cyan-500/60 shadow-lg ring-1 ring-cyan-400'
                    : item.status === 'completed'
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-slate-900/60 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center ${
                    item.status === 'completed' 
                      ? 'bg-emerald-500 text-slate-950'
                      : item.day === 12
                      ? 'bg-cyan-400 text-slate-950 animate-pulse'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {item.day}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white truncate max-w-[170px]">
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-slate-400">
                      {item.category} • +{item.xpReward} XP
                    </span>
                  </div>
                </div>

                {item.day === 12 ? (
                  <Link to="/day/12" className="px-3 py-1 rounded-full bg-cyan-400 text-slate-950 font-black text-[10px] uppercase">
                    START
                  </Link>
                ) : item.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="text-[10px] text-slate-500">Locked</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT SUCCESS PROOF */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Recruiter Visibility</span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Loved by Student Builders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockTestimonials.map((t, idx) => (
            <TiltCard3D key={idx}>
              <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/20 space-y-4 flex flex-col justify-between h-full">
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-cyan-500/20">
                  <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-cyan-500/30" />
                  <div>
                    <h4 className="text-xs font-bold text-white">{t.name}</h4>
                    <p className="text-[11px] text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Got Questions?</span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <FAQAccordion />
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-slate-800/80">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">ABTalks 60-Day Platform</span>
            <span>• Built for Student Builders</span>
          </div>
          <p>© 2026 ABTalks. Mobile-First 390px Redesign.</p>
        </div>
      </footer>

    </div>
  );
};
