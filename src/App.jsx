import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { GamificationProvider } from './context/GamificationContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { AchievementsModal } from './components/AchievementsModal';
import { SuccessModal } from './components/SuccessModal';
import { EdgeCaseSwitcher } from './components/EdgeCaseSwitcher';
import { SmoothScrollProgress } from './components/SmoothScrollProgress';
import { CursorGlow } from './components/CursorGlow';

import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { ChallengePage } from './pages/ChallengePage';

function AnimatedRoutes({ onOpenAchievements }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route 
            path="/" 
            element={<LandingPage onOpenAchievements={onOpenAchievements} />} 
          />
          <Route 
            path="/dashboard" 
            element={<DashboardPage onOpenAchievements={onOpenAchievements} />} 
          />
          <Route 
            path="/day/:dayId" 
            element={<ChallengePage />} 
          />
          <Route 
            path="/day/12" 
            element={<ChallengePage />} 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [achievementsModalOpen, setAchievementsModalOpen] = useState(false);

  return (
    <ThemeProvider>
      <GamificationProvider>
        <Router>
          <div className="min-h-screen bg-slate-950 text-slate-100 transition-colors duration-500 relative selection:bg-cyan-500 selection:text-slate-950">
            
            {/* Smooth Top Scroll Progress Bar */}
            <SmoothScrollProgress />

            {/* Ambient Sapphire Cursor Spotlight Beam */}
            <CursorGlow />

            {/* Demo Real-World Edge Case Selector Bar */}
            <EdgeCaseSwitcher />

            {/* Global Top Navbar */}
            <Navbar onOpenAchievements={() => setAchievementsModalOpen(true)} />

            {/* Animated Smooth Page Routes */}
            <main className="relative z-10">
              <AnimatedRoutes onOpenAchievements={() => setAchievementsModalOpen(true)} />
            </main>

            {/* Mobile Bottom Navigation */}
            <BottomNav onOpenAchievements={() => setAchievementsModalOpen(true)} />

            {/* Global Modals */}
            <AchievementsModal 
              isOpen={achievementsModalOpen} 
              onClose={() => setAchievementsModalOpen(false)} 
            />
            <SuccessModal />

          </div>
        </Router>
      </GamificationProvider>
    </ThemeProvider>
  );
}
