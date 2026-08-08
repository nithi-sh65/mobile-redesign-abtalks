# 📄 PROMPTS.md - ABTalks Redesign Strategy & Prompt Template

This document provides the full prompt engineering blueprint used to generate and refine the **ABTalks 60-Day Platform Mobile-First Redesign**.

---

## 🎯 Master Prompt Architecture

```text
ROLE: Senior UI/UX Designer & Full-Stack React Developer
TASK: Build a mobile-first redesign for the ABTalks 60-day challenge platform.
INSPIRATION:
  - Apple (Clean hierarchy, SF aesthetics, glassmorphism, smooth radial gradients)
  - Linear (Tactile micro-interactions, dark mode elegance, keyboard nav feel, clean typography)
  - Notion (Structured learning roadmap, clean checklists, minimal distraction)
  - Duolingo (Streak fire animations, XP badges, daily rewards, streak freeze shields, confetti fireworks)

TECH STACK:
  - React 18 + Vite
  - Tailwind CSS v4
  - React Router
  - Framer Motion
  - Lucide React Icons
  - Canvas Confetti

REQUIREMENTS:
  1. Mobile-First (390px baseline) with responsive breakpoints for tablet and desktop.
  2. Dark & Light Mode support (defaulting to Linear dark mode).
  3. Interactive gamification state using React Context & LocalStorage.
  4. 3 Main Routes:
     - '/' Landing Page (Hero, Timeline, Features, Success Stories, FAQ, Footer)
     - '/dashboard' Dashboard (Greeting, Streak, XP, Level, Progress Ring, AI Mentor, Heatmap, Leaderboard, Daily Reward)
     - '/day/12' Challenge Page (Task, Instructions, Checklist, Code Snippet, Submission Form, Confetti Celebration Modal)
```

---

## 📐 Design System Tokens & Principles

- **Typography**: Inter (Body) & Outfit (Headings)
- **Glassmorphism**: `backdrop-blur-xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80`
- **Gradients**:
  - Primary Accent: `from-indigo-600 via-purple-600 to-pink-500`
  - Streak Fire: `from-orange-500 to-amber-500`
  - XP Boost: `from-amber-400 to-orange-500`
- **Animations**:
  - Flame pulse keyframes (`@keyframes flamePulse`)
  - Spring physics (`stiffness: 400, damping: 25`)
  - Entry staggered transitions (`staggerChildren: 0.08`)

---

## 🏆 Hackathon Evaluation Checklist

- [x] **Aesthetics**: Rich glassmorphism, dark/light themes, glowing ambient backdrops.
- [x] **UX**: Touch targets >44px on mobile, bottom tab bar, responsive layout across 390px - 1440px.
- [x] **Interactive Gamification**: Live state for XP, streak, streak freeze toggle, daily rewards claim, and confetti submission modal.
- [x] **Performance**: Zero external backend latencies, 100% Vite fast build.
