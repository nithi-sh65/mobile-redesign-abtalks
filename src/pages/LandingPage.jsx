import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, Flame, Zap, ArrowRight, CheckCircle2, ShieldCheck, 
  Code, Layout, Terminal, Trophy, Users, Star, MessageSquare, ChevronRight, Disc, Compass
} from 'lucide-react';
import { FAQAccordion } from '../components/FAQAccordion';
import { TiltCard3D } from '../components/TiltCard3D';
import { mockJourneyTimeline, mockTestimonials } from '../data/mockData';
import { fadeInUp, staggerContainer, cardHover } from '../animations/variants';

export const LandingPage = ({ onOpenAchievements }) => {
  return (
    <div className="min-h-screen space-y-20 sm:space-y-32 pb-24 overflow-hidden relative">
      
      {/* HERO SECTION */}
      <section className="relative pt-10 sm:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        
        {/* Bugatti Sapphire Ambient Glows */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/15 dark:bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500/15 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Background Rotating Tourbillon Ring Graphic */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 opacity-10 dark:opacity-20 pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-cyan-500/40 border-dashed animate-tourbillon flex items-center justify-center">
            <div className="w-[450px] h-[450px] rounded-full border border-indigo-500/40 border-dashed" />
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto space-y-6"
        >
          {/* Top Sapphire Badge */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full sapphire-glass border border-cyan-500/40 text-cyan-400 text-xs font-extrabold tracking-widest uppercase sapphire-glow">
            <Compass className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '12s' }} />
            <span>BUGATTI-GRADE PRECISION REDESIGN</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            variants={fadeInUp}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08]"
          >
            Craft Engineering Mastery in <br />
            <span className="gradient-text font-serif italic">60 Precision Days.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={fadeInUp}
            className="text-sm sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Tactile spring physics, Jacob & Co sapphire glass reflections, Linear micro-interactions, and Duolingo streak fire motivation.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-600 to-pink-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 tracking-wide uppercase"
            >
              <span>Explore Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/day/12"
              className="w-full sm:w-auto px-9 py-4 rounded-full sapphire-glass hover:bg-slate-900/90 text-white font-bold text-sm border border-cyan-500/30 transition-all flex items-center justify-center gap-2 tracking-wide"
            >
              <span>Try Day 12 Challenge</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </Link>
          </motion.div>

          {/* Key Stat Badges */}
          <motion.div variants={fadeInUp} className="pt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl sapphire-glass border border-orange-500/30">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-flame" />
              <span>12-Day Active Streaks</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl sapphire-glass border border-amber-500/30">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>+150 XP Daily Rewards</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl sapphire-glass border border-cyan-500/30">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Zero Backend Dependencies</span>
            </div>
          </motion.div>

        </motion.div>

        {/* HERO 3D TILT SHOWCASE MOCKUP */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-14 relative max-w-4xl mx-auto"
        >
          <TiltCard3D className="rounded-3xl sapphire-glass border border-cyan-500/30 shadow-2xl sapphire-glow p-5 sm:p-7 text-left">
            <div className="flex items-center justify-between pb-5 border-b border-cyan-500/20">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shadow-sm" />
                <span className="ml-3 text-xs font-mono text-cyan-300/80">abtalks-bugatti-sapphire.app</span>
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                390px Viewport Baseline
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              {/* Card 1 */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-slate-900/80 to-transparent border border-cyan-500/30 space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-cyan-400 tracking-wider">Day 12 Active</span>
                  <Flame className="w-4 h-4 text-orange-500 animate-flame" />
                </div>
                <h4 className="text-base font-extrabold text-white">Framer Spring Physics</h4>
                <p className="text-xs text-slate-300 leading-relaxed">Tactile gestures, stiffness:400, damping:25 & sapphire glass tokens.</p>
              </div>

              {/* Card 2 */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-500/10 via-slate-900/80 to-transparent border border-purple-500/30 space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-purple-400 tracking-wider">AI Mentor</span>
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                <h4 className="text-base font-extrabold text-white">Smart Guidance</h4>
                <p className="text-xs text-slate-300 leading-relaxed">"You're only 2 days away from your longest streak of 18 days!"</p>
              </div>

              {/* Card 3 */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-slate-900/80 to-transparent border border-emerald-500/30 space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">Gamification</span>
                  <Trophy className="w-4 h-4 text-amber-400" />
                </div>
                <h4 className="text-base font-extrabold text-white">1850 XP Earned</h4>
                <p className="text-xs text-slate-300 leading-relaxed">Level 5 Code Architect with 12 achievements unlocked.</p>
              </div>
            </div>
          </TiltCard3D>
        </motion.div>
      </section>

      {/* WHY JOIN SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-400">Crafted for Excellence</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Why Join the 60-Day Challenge?
          </h2>
          <p className="text-xs sm:text-base text-slate-400 max-w-xl mx-auto font-light">
            Passive tutorial watching yields zero proof of work. ABTalks forces daily GitHub & LinkedIn output.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Code, title: "Daily Proof of Work", desc: "Submit real GitHub repositories & share breakdowns on LinkedIn daily." },
            { icon: Layout, title: "Apple & Linear UI", desc: "Master glassmorphism, responsive grids, and spring physics micro-interactions." },
            { icon: Trophy, title: "Duolingo Gamification", desc: "Streak fires, XP bonuses, level progression, and streak freeze shields." },
            { icon: Users, title: "Community Leaderboard", desc: "Compete with global builders on season podium rankings." }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <TiltCard3D key={idx}>
                <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/20 space-y-4 h-full">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-light">{item.desc}</p>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </section>

      {/* 60-DAY JOURNEY TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-10 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-8 sapphire-glow">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Interactive Roadmap</span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                60-Day Curriculum Journey
              </h2>
            </div>
            <Link
              to="/dashboard"
              className="text-xs font-extrabold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 uppercase tracking-wider"
            >
              <span>View Full Dashboard</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Timeline Nodes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockJourneyTimeline.slice(0, 6).map((item) => (
              <div
                key={item.day}
                className={`p-5 rounded-2xl border transition-all flex items-center justify-between ${
                  item.day === 12
                    ? 'bg-cyan-500/15 border-cyan-500/60 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400'
                    : item.status === 'completed'
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-slate-900/60 border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className={`w-9 h-9 rounded-xl font-black text-xs flex items-center justify-center ${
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
                    <span className="text-[10px] text-slate-400 font-medium">
                      {item.category} • +{item.xpReward} XP
                    </span>
                  </div>
                </div>

                {item.day === 12 ? (
                  <Link to="/day/12" className="px-3.5 py-1.5 rounded-full bg-cyan-400 text-slate-950 font-black text-[10px] uppercase tracking-wider">
                    START
                  </Link>
                ) : item.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="text-[10px] text-slate-500 uppercase font-mono">Locked</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES / TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Alumni Feedback</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Loved by Engineers Worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {mockTestimonials.map((t, idx) => (
            <TiltCard3D key={idx}>
              <div className="p-7 rounded-3xl sapphire-glass border border-cyan-500/20 space-y-5 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic font-light">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-cyan-500/20">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-cyan-500/40" />
                  <div>
                    <h4 className="text-xs font-extrabold text-white">{t.name}</h4>
                    <p className="text-[11px] text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Got Questions?</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <FAQAccordion />
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 border-t border-slate-800/80">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">ABTalks 60D Platform</span>
            <span>• Bugatti Tourbillon Sapphire Edition</span>
          </div>
          <p>© 2026 ABTalks. Engineered with Apple, Linear & Jacob & Co aesthetics.</p>
        </div>
      </footer>

    </div>
  );
};
