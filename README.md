# 🚀 ABTalks Platform - Premium Mobile-First Redesign

> **Award-Winning Hackathon Entry** combining the design aesthetics of **Apple**, micro-interactions of **Linear**, structured clarity of **Notion**, and gamification mechanics of **Duolingo**.

---

## 🌟 Key Highlights & Features

- 📱 **Mobile-First Design (390px Viewport Baseline)**: Tailored with native bottom tab navigation, >44px touch target padding, and responsive fluid layouts for tablet and desktop viewports.
- 🎨 **Apple & Linear Aesthetics**: Glassmorphism (`backdrop-blur-xl`), subtle radial glows, custom typography, dark/light theme switching with smooth transitions.
- 🎮 **Duolingo Gamification Engine**:
  - 🔥 **Animated Flame Streaks**: Active streak tracking with pulse physics.
  - ⚡ **XP & Level Progression**: Level 5 "Code Architect" badge and real-time XP counters.
  - 🏆 **Achievements Gallery**: Modal gallery with 8+ unlocked and locked badges.
  - 🥇 **Global Leaderboard**: Podium rankings for top learners with live user rank indicators.
  - 🎁 **Daily Bonus Rewards**: Interactive +50 XP claim banner.
  - 🛡️ **Streak Freeze Protection**: Safeguard active streak status.
  - 🤖 **AI Mentor Card**: Contextual encouragement tips ("You're 2 days away from your longest streak!").
  - 🎆 **Confetti Celebrations**: Full-screen firework celebrations upon submitting challenges!
- 📊 **Productivity App Experience**:
  - 🟢 **GitHub-Style 60-Day Contribution Heatmap** with interactive cell hover tooltips.
  - ⭕ **Apple Watch-Style Progress Ring** showing overall completion percentage.
  - 📅 **Interactive Journey Calendar** & Weekly Goal progress bar.

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fireworks Effect**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Routing**: `react-router-dom`

---

## 🚦 Available Routes

1. **`/` - Landing Page**: Hero section with dynamic floating cards, Why Join benefits, 60-day interactive curriculum roadmap, alumni success stories slider, FAQ accordion, and footer.
2. **`/dashboard` - Dashboard Page**: Personal welcome banner, stats ring, AI mentor card, daily rewards banner, contribution heatmap, achievements gallery, leaderboard, and recent activity log.
3. **`/day/12` - Challenge Page**: Detailed challenge page with difficulty tags, estimated time, learning resource links, step-by-step instructions, interactive checklist, code snippet box, GitHub repo URL submission, and confetti fireworks celebration screen!

---

## 💻 Local Setup & Development Instructions

```bash
# 1. Clone or navigate to project directory
cd "mobile redesign"

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Open in browser
# Visit http://localhost:5173
```

---

## 📁 Folder Structure

```
src/
├── animations/         # Framer Motion variants & spring physics configurations
├── components/         # Reusable UI components (Navbar, BottomNav, AIMentorCard, Heatmap, etc.)
├── context/            # ThemeContext & GamificationContext (with LocalStorage state)
├── data/               # Mock JSON data (timeline, achievements, leaderboard, FAQs, quotes)
├── pages/              # LandingPage, DashboardPage, ChallengePage
└── index.css           # Tailwind v4 import & custom glassmorphism / animation utility classes
```
