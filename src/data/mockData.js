export const mockUserProfile = {
  id: "active",
  name: "Alex Rivera",
  handle: "@alex_designcode",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  college: "IIT Bombay • B.Tech CSE",
  track: "Full-Stack Web Dev Track",
  role: "Student Developer",
  streak: 12,
  longestStreak: 15,
  streakFreezeActive: true,
  streakFreezeCount: 2,
  xp: 1850,
  xpToNextLevel: 2500,
  level: 5,
  levelTitle: "Code Architect",
  rank: 3,
  totalCompletedDays: 11,
  totalDays: 60,
  weeklyGoal: 7,
  weeklyProgress: 6,
  missedYesterday: false,
  momentumDays: [
    { day: "Mon", completed: true },
    { day: "Tue", completed: true },
    { day: "Wed", completed: true },
    { day: "Thu", completed: true },
    { day: "Fri", completed: true },
    { day: "Sat", completed: false },
    { day: "Sun", completed: true }
  ],
  percentile: 18 // Top 18% this week
};

export const presetProfiles = {
  active: {
    ...mockUserProfile,
    id: "active",
    name: "Alex Rivera",
    streak: 12,
    xp: 1850,
    totalCompletedDays: 11,
    missedYesterday: false,
  },
  firstDay: {
    id: "firstDay",
    name: "Rohan Sharma (Day 1 Beginner)",
    handle: "@rohan_codes",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    college: "Delhi Technological University (DTU)",
    track: "Frontend Master Track",
    role: "Aspiring Engineer",
    streak: 0,
    longestStreak: 0,
    streakFreezeActive: false,
    streakFreezeCount: 1,
    xp: 0,
    xpToNextLevel: 500,
    level: 1,
    levelTitle: "Novice Explorer",
    rank: 42,
    totalCompletedDays: 0,
    totalDays: 60,
    weeklyGoal: 7,
    weeklyProgress: 0,
    missedYesterday: false,
    momentumDays: [
      { day: "Mon", completed: false },
      { day: "Tue", completed: false },
      { day: "Wed", completed: false },
      { day: "Thu", completed: false },
      { day: "Fri", completed: false },
      { day: "Sat", completed: false },
      { day: "Sun", completed: false }
    ],
    percentile: 95
  },
  missedDay: {
    id: "missedDay",
    name: "Priya Patel (Missed Yesterday)",
    handle: "@priya_dev",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    college: "BITS Pilani • Electronics",
    track: "Full-Stack Track",
    role: "Developer in Training",
    streak: 0,
    longestStreak: 14,
    streakFreezeActive: false,
    streakFreezeCount: 1,
    xp: 1420,
    xpToNextLevel: 2000,
    level: 4,
    levelTitle: "Consistent Builder",
    rank: 18,
    totalCompletedDays: 11,
    totalDays: 60,
    weeklyGoal: 7,
    weeklyProgress: 4,
    missedYesterday: true,
    momentumDays: [
      { day: "Mon", completed: true },
      { day: "Tue", completed: true },
      { day: "Wed", completed: true },
      { day: "Thu", completed: true },
      { day: "Fri", completed: false },
      { day: "Sat", completed: false },
      { day: "Sun", completed: false }
    ],
    percentile: 35
  },
  emptyProfile: {
    id: "emptyProfile",
    name: "New Student",
    handle: "@new_student",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
    college: "Select College...",
    track: "Unassigned Track",
    role: "Unverified Student",
    streak: 0,
    longestStreak: 0,
    streakFreezeActive: false,
    streakFreezeCount: 0,
    xp: 0,
    xpToNextLevel: 500,
    level: 1,
    levelTitle: "Freshman",
    rank: 99,
    totalCompletedDays: 0,
    totalDays: 60,
    weeklyGoal: 7,
    weeklyProgress: 0,
    missedYesterday: false,
    momentumDays: [
      { day: "Mon", completed: false },
      { day: "Tue", completed: false },
      { day: "Wed", completed: false },
      { day: "Thu", completed: false },
      { day: "Fri", completed: false },
      { day: "Sat", completed: false },
      { day: "Sun", completed: false }
    ],
    percentile: 99
  }
};

export const mockJourneyTimeline = Array.from({ length: 60 }, (_, i) => {
  const dayNum = i + 1;
  let status = "locked";
  if (dayNum <= 11) status = "completed";
  else if (dayNum === 12) status = "current";

  const topics = [
    "HTML5 Semantic Architecture",
    "CSS Grid & Flexbox Mastery",
    "Tailwind Utility System",
    "JavaScript ES6+ Deep Dive",
    "Async JS & Fetch API",
    "DOM Manipulation & Events",
    "React Fundamentals & JSX",
    "Component State & Props",
    "Custom React Hooks",
    "Context API & State Mgmt",
    "Framer Motion Micro-Interactions",
    "Build a Weather Dashboard",
    "RESTful API Integration",
    "Next.js App Router Architecture",
    "TypeScript Type Safety",
    "Server Components & SSR",
    "Database Schema Design",
    "Prisma ORM & PostgreSQL",
    "Authentication with NextAuth",
    "Tailwind Glassmorphic Components"
  ];

  return {
    day: dayNum,
    title: `Day ${dayNum}: ${topics[i % topics.length]}`,
    category: dayNum <= 15 ? "Frontend Core" : dayNum <= 35 ? "Advanced React & Next.js" : dayNum <= 50 ? "Full-Stack Backend" : "Capstone Project",
    difficulty: dayNum === 12 ? "Intermediate" : dayNum % 3 === 0 ? "Advanced" : "Intermediate",
    estimatedMinutes: dayNum === 12 ? 90 : 30 + (dayNum % 4) * 15,
    xpReward: dayNum === 12 ? 100 : 100 + (dayNum % 3) * 25,
    status: status,
  };
});

export const mockDay12Challenge = {
  day: 12,
  title: "Build a Weather Dashboard",
  subtitle: "Create a responsive, real-time weather application that fetches live forecast metrics and displays dynamic weather condition icons.",
  difficulty: "Intermediate",
  estimatedTime: "90 minutes",
  xpReward: 100,
  category: "React & API Integration",
  tags: ["React", "API Integration", "Responsive UI", "Tailwind CSS"],
  missionSpecs: [
    "Current temperature & location display",
    "Live weather condition icons & descriptions",
    "5-day forecast layout cards",
    "Interactive location search bar with instant filter"
  ],
  practiceTopics: ["React Hooks", "API Integration", "Responsive Mobile-First UI"],
  learningResources: [
    { title: "OpenWeather API Documentation", type: "📘 API Docs", url: "https://openweathermap.org/api", readTime: "5 min read" },
    { title: "Building Weather Apps with React Hooks", type: "🎥 Video Guide", url: "#", readTime: "15 min watch" },
    { title: "Starter Hint: Handling API Async States & Spinners", type: "💡 Starter Hint", url: "#", readTime: "3 min read" }
  ],
  codeSnippet: `import React, { useState, useEffect } from 'react';

export const WeatherDashboard = () => {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('Mumbai');

  const fetchWeather = async (cityName) => {
    // API Integration Example
    const res = await fetch(\`https://api.weatherapi.com/v1/forecast.json?q=\${cityName}\`);
    const data = await res.json();
    setWeather(data);
  };

  useEffect(() => { fetchWeather(city); }, []);

  return (
    <div className="p-6 bg-slate-900 text-white rounded-3xl">
      <h3 className="text-xl font-bold">{city} Weather</h3>
      {weather && <p className="text-3xl font-extrabold mt-2">28°C • Sunny</p>}
    </div>
  );
};`
};

export const mockNextAchievement = {
  id: "a_next",
  title: "30-Day Builder",
  description: "Complete 30 consecutive challenge days and build 30 public commits.",
  icon: "🏆",
  currentProgress: 28,
  targetProgress: 30,
  daysLeft: 2,
};

export const mockAICoachTip = {
  title: "Your AI Coach",
  contextMessage: "You've completed 11 days without missing a challenge. Today's task involves API integration. Recommended: Spend 20 minutes reviewing REST APIs & async fetch before starting.",
  actionLabel: "Ask Coach →"
};

export const mockAchievements = [
  { id: "a1", icon: "🔥", title: "Streak Starter", description: "Completed 7 consecutive challenge days without missing a beat.", unlocked: true, unlockedAt: "3 days ago" },
  { id: "a2", icon: "⚡", title: "Code Speedster", description: "Submitted a challenge in under 20 minutes with 100% test pass rate.", unlocked: true, unlockedAt: "Yesterday" },
  { id: "a3", icon: "🛡️", title: "Shield Master", description: "Activated a Streak Freeze to preserve your progress during busy days.", unlocked: true, unlockedAt: "5 days ago" },
  { id: "a4", icon: "🏆", title: "Consistent Builder", description: "Completed Day 12 challenge and pushed proof of work.", unlocked: true, unlockedAt: "1 day ago" },
  { id: "a5", icon: "👑", title: "Top 3 Leaderboard", description: "Clambered into the top 3 global positions on the ABTalks leaderboard.", unlocked: false, unlockedAt: null },
  { id: "a6", icon: "🚀", title: "60-Day Titan", description: "Complete all 60 days of the ABTalks master journey.", unlocked: false, unlockedAt: null },
  { id: "a7", icon: "🦉", title: "Night Owl Coder", description: "Submitted a challenge between 11:00 PM and 3:00 AM after college classes.", unlocked: true, unlockedAt: "4 days ago" },
  { id: "a8", icon: "🌟", title: "Recruiter Spotlight", description: "Received 50+ likes on a LinkedIn proof-of-work post.", unlocked: false, unlockedAt: null },
];

export const mockLeaderboard = [
  { rank: 1, name: "Sophia Chen", college: "IIT Delhi", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80", xp: 2450, streak: 24, badge: "Grandmaster" },
  { rank: 2, name: "Marcus Vance", college: "NIT Trichy", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", xp: 2120, streak: 19, badge: "Master" },
  { rank: 3, name: "Alex Rivera (You)", college: "IIT Bombay", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", xp: 1850, streak: 12, badge: "Architect", isCurrentUser: true },
  { rank: 4, name: "Elena Rostova", college: "IIIT Hyderabad", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80", xp: 1720, streak: 14, badge: "Specialist" },
  { rank: 5, name: "Devon Thorne", college: "BITS Pilani", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", xp: 1680, streak: 11, badge: "Specialist" },
];

export const mockFaqs = [
  { question: "What is ABTalks 60-Day Journey?", answer: "ABTalks is an intensive, gamified 60-day challenge designed to transform Indian college students into world-class UI/UX engineers and full-stack developers through daily bite-sized projects." },
  { question: "Do I need prior experience with React?", answer: "Basic JavaScript knowledge is recommended. The journey starts with foundational HTML/CSS/JS and smoothly elevates to React, Next.js, Framer Motion, and database architecture." },
  { question: "How does the streak system work?", answer: "Completing your daily challenge before midnight earns +100 XP and increments your streak counter. If life happens, you can use a Streak Freeze shield to safeguard your streak!" },
  { question: "Is this program free or paid?", answer: "The core 60-day curriculum and daily challenges are 100% free forever for ambitious college coders." },
  { question: "How are submissions verified?", answer: "Submissions require a GitHub repository link and a LinkedIn post URL. Our automated AI reviewer checks your code structure and unlocks your XP instantly." }
];

export const mockTestimonials = [
  { name: "Sarah Jenkins", role: "Frontend Dev @ Vercel (IIT Madras Alum)", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", quote: "Posting my daily LinkedIn & GitHub proof of work got me noticed by Vercel recruiters before I even graduated!" },
  { name: "Liam Patel", role: "Product Engineer @ Linear (BITS Alum)", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", quote: "The combination of micro-animations, structured challenges, and proof-of-work posting completely elevated my portfolio." },
  { name: "Amara Diallo", role: "UI Architect @ Stripe (NIT Surathkal Alum)", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80", quote: "Duolingo-style streak motivation meets Apple-grade aesthetics. Hands down the best dev learning experience." }
];

export const mockActivityLogs = [
  { id: 1, type: "challenge", text: "Completed Day 11: Context API & State Mgmt", time: "Yesterday", xp: "+125 XP" },
  { id: 2, type: "badge", text: "Unlocked Glassmorphic Pioneer badge", time: "1 day ago", icon: "💎" },
  { id: 3, type: "streak", text: "Reached 12-Day Streak Fire!", time: "2 days ago", icon: "🔥" },
  { id: 4, type: "shield", text: "Purchased Streak Freeze Shield", time: "5 days ago", icon: "🛡️" }
];
