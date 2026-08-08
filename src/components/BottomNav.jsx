import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, LayoutDashboard, Code2, Trophy } from 'lucide-react';

export const BottomNav = ({ onOpenAchievements }) => {
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Day 12", path: "/day/12", icon: Code2, badge: "LIVE" },
    { label: "Badges", action: onOpenAchievements, icon: Trophy }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = item.path ? location.pathname === item.path : false;

          const content = (
            <motion.div
              whileTap={{ scale: 0.9 }}
              className={`flex flex-col items-center gap-1 py-1 px-4 rounded-2xl relative transition-colors ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-2xl"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {item.badge && (
                  <span className="absolute -top-1 -right-2 px-1 text-[8px] font-extrabold uppercase bg-emerald-500 text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </motion.div>
          );

          if (item.action) {
            return (
              <button key={index} onClick={item.action} className="focus:outline-none">
                {content}
              </button>
            );
          }

          return (
            <Link key={index} to={item.path}>
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
};
