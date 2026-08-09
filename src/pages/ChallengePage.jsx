import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Clock, Zap, CheckSquare, ExternalLink, 
  BookOpen, Code2, Sparkles, CheckCircle2, Copy, Send, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGamification } from '../context/GamificationContext';
import { mockDay12Challenge } from '../data/mockData';

const GithubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const ChallengePage = () => {
  const { submitChallenge, journey } = useGamification();

  const day12Status = journey.find(j => j.day === 12)?.status === 'completed';

  const [repoUrl, setRepoUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyCode = () => {
    navigator.clipboard.writeText(mockDay12Challenge.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!repoUrl || !repoUrl.includes('github.com')) {
      setErrorMsg('Please enter a valid GitHub repository URL (e.g., https://github.com/username/weather-dashboard)');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      submitChallenge(12, repoUrl, linkedinUrl);
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>← Back to Dashboard</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-black uppercase px-3 py-1 rounded-full sapphire-glass text-cyan-400 border border-cyan-500/40">
            DAY 12 OF 60
          </span>
          {day12Status && (
            <span className="text-[11px] font-extrabold uppercase px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Completed
            </span>
          )}
        </div>
      </div>

      {/* MISSION CONTROL HEADER */}
      <div className="p-6 sm:p-8 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider">BUILD MISSION</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          BUILD: {mockDay12Challenge.title}
        </h1>

        <div className="flex items-center gap-4 text-xs font-bold text-slate-300 pt-1">
          <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 font-mono text-cyan-400">
            {mockDay12Challenge.difficulty}
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <Clock className="w-4 h-4 text-cyan-400" />
            ⏱ {mockDay12Challenge.estimatedTime}
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 fill-amber-300" />
            +{mockDay12Challenge.xpReward} XP
          </span>
        </div>
      </div>

      {/* MISSION REQUIREMENTS */}
      <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-4 shadow-xl">
        <h2 className="text-xs font-mono font-extrabold text-cyan-400 uppercase tracking-widest pb-2 border-b border-cyan-500/20">
          MISSION SPECIFICATIONS
        </h2>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
          Build a responsive weather dashboard that displays:
        </p>

        <ul className="space-y-2.5 pt-1">
          {mockDay12Challenge.missionSpecs.map((spec, idx) => (
            <li key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-slate-200 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* WHAT YOU'LL PRACTICE */}
      <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-3 shadow-xl">
        <h2 className="text-xs font-mono font-extrabold text-cyan-400 uppercase tracking-widest pb-2 border-b border-cyan-500/20">
          WHAT YOU'LL PRACTICE
        </h2>

        <div className="flex flex-wrap gap-2 pt-1">
          {mockDay12Challenge.practiceTopics.map((topic, idx) => (
            <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-cyan-300 font-mono text-xs border border-cyan-500/30">
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* RESOURCES & STARTER CODE */}
      <div className="p-6 rounded-3xl sapphire-glass border border-cyan-500/30 space-y-4 shadow-xl">
        <h2 className="text-xs font-mono font-extrabold text-cyan-400 uppercase tracking-widest pb-2 border-b border-cyan-500/20">
          RESOURCES
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {mockDay12Challenge.learningResources.map((res, idx) => (
            <a
              key={idx}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all space-y-1.5 group"
            >
              <div className="flex items-center justify-between text-xs font-bold text-cyan-400">
                <span>{res.type}</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <h4 className="text-xs font-bold text-white line-clamp-2">{res.title}</h4>
            </a>
          ))}
        </div>

        {/* Code Snippet */}
        <div className="mt-4 rounded-2xl bg-slate-950 text-slate-200 p-4 font-mono text-xs overflow-x-auto relative border border-slate-800">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400">
            <span>WeatherDashboard.jsx Starter</span>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              {copiedCode ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCode ? 'Copied' : 'Copy Hint Snippet'}</span>
            </button>
          </div>
          <pre className="text-slate-300 leading-relaxed">{mockDay12Challenge.codeSnippet}</pre>
        </div>
      </div>

      {/* SUBMIT YOUR PROOF FORM */}
      <div className="p-6 sm:p-8 rounded-3xl sapphire-glass border border-cyan-500/40 space-y-6 shadow-2xl sapphire-glow">
        <div className="flex items-center gap-3 pb-3 border-b border-cyan-500/20">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center text-slate-950 shadow-lg font-black">
            <Send className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white uppercase tracking-wide">SUBMIT YOUR PROOF</h2>
            <p className="text-xs text-slate-300">Paste your public GitHub repo & LinkedIn breakdown URLs</p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-white flex items-center gap-2">
              <GithubIcon className="w-4 h-4 text-cyan-400" />
              <span>GitHub Repository <span className="text-rose-400">*</span></span>
            </label>
            <input
              type="url"
              required
              placeholder="https://github.com/username/weather-dashboard"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-white flex items-center gap-2">
              <LinkedinIcon className="w-4 h-4 text-blue-400" />
              <span>LinkedIn Post <span className="text-slate-400 font-normal">(Optional)</span></span>
            </label>
            <input
              type="url"
              placeholder="https://linkedin.com/posts/username_abtalks-day12-activity"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <button
            disabled={isSubmitting}
            type="submit"
            className="w-full py-4 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase tracking-wide mt-2"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Verifying Mission Proof...</span>
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 fill-slate-950" />
                <span>Submit Mission</span>
              </>
            )}
          </button>
        </form>
      </div>

    </div>
  );
};
