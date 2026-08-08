import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Clock, Zap, CheckSquare, ExternalLink, 
  BookOpen, Code2, Sparkles, CheckCircle2, Copy, Send, AlertCircle
} from 'lucide-react';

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
import { Link } from 'react-router-dom';
import { useGamification } from '../context/GamificationContext';
import { mockDay12Challenge } from '../data/mockData';
import { fadeInUp, staggerContainer } from '../animations/variants';

export const ChallengePage = () => {
  const { submitChallenge, journey } = useGamification();

  const day12Status = journey.find(j => j.day === 12)?.status === 'completed';

  const [checklist, setChecklist] = useState(mockDay12Challenge.checklist);
  const [repoUrl, setRepoUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleChecklistItem = (id) => {
    setChecklist(prev =>
      prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item)
    );
  };

  const completedCount = checklist.filter(c => c.completed).length;
  const progressPercent = Math.round((completedCount / checklist.length) * 100);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(mockDay12Challenge.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!repoUrl || !repoUrl.includes('github.com')) {
      setErrorMsg('Please enter a valid GitHub repository URL (e.g., https://github.com/username/repo)');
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24">
      
      {/* Navigation Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            Day 12 Challenge
          </span>
          {day12Status && (
            <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Completed
            </span>
          )}
        </div>
      </div>

      {/* CHALLENGE HEADER */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold text-xs flex items-center gap-1 border border-amber-500/20">
            <Zap className="w-3.5 h-3.5 fill-amber-500" />
            +{mockDay12Challenge.xpReward} XP Reward
          </span>

          <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            Est. {mockDay12Challenge.estimatedTime}
          </span>

          <span className="px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs">
            Difficulty: {mockDay12Challenge.difficulty}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          {mockDay12Challenge.title}
        </h1>

        <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {mockDay12Challenge.subtitle}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {mockDay12Challenge.tags.map((tag, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-[11px] font-mono border border-slate-200 dark:border-slate-800">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* LEARNING RESOURCES */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Learning Resources</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {mockDay12Challenge.learningResources.map((res, idx) => (
            <a
              key={idx}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800/80 hover:border-indigo-500/50 transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between text-xs text-indigo-500 font-bold">
                <span>{res.type}</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">{res.title}</h4>
              <span className="text-[10px] text-slate-400 block">{res.readTime}</span>
            </a>
          ))}
        </div>
      </div>

      {/* TASK INSTRUCTIONS & CODE STARTER */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-indigo-500" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Task Instructions</h2>
        </div>

        <ol className="space-y-2 pl-4 list-decimal text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {mockDay12Challenge.instructions.map((step, idx) => (
            <li key={idx} className="pl-1">{step}</li>
          ))}
        </ol>

        {/* Code Snippet */}
        <div className="mt-4 rounded-2xl bg-slate-900 text-slate-200 p-4 font-mono text-xs overflow-x-auto relative border border-slate-800 shadow-xl">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400">
            <span>InteractiveCard.jsx</span>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              {copiedCode ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCode ? 'Copied' : 'Copy Snippet'}</span>
            </button>
          </div>
          <pre className="text-slate-300 leading-relaxed">{mockDay12Challenge.codeSnippet}</pre>
        </div>
      </div>

      {/* INTERACTIVE CHECKLIST */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-indigo-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Submission Checklist</h2>
          </div>
          <span className="text-xs font-mono font-bold text-indigo-500">{completedCount} of {checklist.length} ({progressPercent}%)</span>
        </div>

        {/* Checklist Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500"
          />
        </div>

        <div className="space-y-2.5 pt-2">
          {checklist.map((item) => (
            <label
              key={item.id}
              onClick={() => toggleChecklistItem(item.id)}
              className={`p-3 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                item.completed
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-900 dark:text-white'
                  : 'bg-slate-100/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => {}}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
              />
              <span className={`text-xs font-medium ${item.completed ? 'line-through opacity-80' : ''}`}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* SUBMISSION FORM */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-indigo-500/30 dark:border-indigo-500/20 space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center text-white shadow-lg">
            <Send className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Submit Proof of Work</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Attach your GitHub repo and LinkedIn post to claim +150 XP</p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Repository URL <span className="text-rose-500">*</span></span>
            </label>
            <input
              type="url"
              required
              placeholder="https://github.com/username/abtalks-day12"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl glass-card border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <LinkedinIcon className="w-4 h-4 text-blue-500" />
              <span>LinkedIn Post URL (Optional)</span>
            </label>
            <input
              type="url"
              placeholder="https://linkedin.com/posts/username_abtalks-day12-activity"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl glass-card border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <motion.button
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            disabled={isSubmitting}
            type="submit"
            className="w-full py-4 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/30 hover:brightness-110 transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Verifying Submission & Unlocking XP...</span>
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>Submit Day 12 Challenge & Claim +150 XP</span>
              </>
            )}
          </motion.button>
        </form>
      </div>

    </div>
  );
};
