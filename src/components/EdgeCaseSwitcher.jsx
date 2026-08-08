import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sliders, Sparkles, AlertTriangle, User, Flame, RefreshCw } from 'lucide-react';
import { useGamification } from '../context/GamificationContext';

export const EdgeCaseSwitcher = () => {
  const { profile, switchPresetProfile } = useGamification();
  const [isOpen, setIsOpen] = useState(false);

  const presets = [
    { key: 'active', label: '🚀 Active Student (12d Streak)', desc: 'Full activity, Level 5, achievements unlocked' },
    { key: 'firstDay', label: '🌱 First Day (Zero Streak)', desc: 'New student starting Day 1 with 0 XP' },
    { key: 'missedDay', label: '⚠️ Missed Yesterday', desc: 'Broken streak alert & recovery shield option' },
    { key: 'emptyProfile', label: '👤 Empty Profile', desc: 'Minimal unverified profile setup state' }
  ];

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800 text-xs py-2 px-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Label & Active State Pill */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-mono font-bold text-[11px] text-slate-300">DEMO EDGE-CASE SWITCHER:</span>
          <span className="font-bold text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-500/30">
            {profile.id === 'firstDay' ? '🌱 First Day (0 Streak)' : profile.id === 'missedDay' ? '⚠️ Missed Yesterday' : profile.id === 'emptyProfile' ? '👤 Empty Profile' : '🚀 Active Experienced'}
          </span>
        </div>

        {/* Dropdown Toggle */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 font-semibold text-[11px] transition-colors"
          >
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span>Test Edge Cases</span>
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute right-0 mt-2 w-72 glass-panel bg-slate-900/95 rounded-2xl p-3 shadow-2xl z-50 border border-slate-800 text-slate-100"
              >
                <div className="pb-2 border-b border-slate-800 mb-2">
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Select Test Profile State</h4>
                </div>
                <div className="space-y-1">
                  {presets.map((p) => (
                    <button
                      key={p.key}
                      onClick={() => {
                        switchPresetProfile(p.key);
                        setIsOpen(false);
                      }}
                      className={`w-full text-left p-2 rounded-xl text-xs transition-all flex flex-col ${
                        profile.id === p.key ? 'bg-indigo-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <span>{p.label}</span>
                      <span className="text-[10px] opacity-75 font-normal">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
