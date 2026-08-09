import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, Target, User } from 'lucide-react';

export const BottomNav = ({ onOpenAchievements }) => {
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "Progress", path: "/dashboard", icon: Compass },
    { label: "Missions", path: "/day/12", icon: Target, badge: "DAY 12" },
    { label: "Me", action: onOpenAchievements, icon: User }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-2.5 bg-slate-950/90 backdrop-blur-2xl border-t border-slate-800/80">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = item.path ? location.pathname === item.path : false;

          const content = (
            <motion.div
              whileTap={{ scale: 0.9 }}
              className={`flex flex-col items-center gap-1 py-1 px-4 rounded-2xl relative transition-colors ${
                isActive
                  ? 'text-cyan-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-cyan-500/15 rounded-2xl border border-cyan-500/30"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px] text-cyan-400' : 'stroke-2'}`} />
                {item.badge && (
                  <span className="absolute -top-1 -right-3 px-1 text-[7px] font-black uppercase bg-cyan-400 text-slate-950 rounded-full">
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
