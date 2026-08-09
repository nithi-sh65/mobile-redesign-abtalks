import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUserProfile, mockJourneyTimeline, mockAchievements, mockLeaderboard, mockActivityLogs, presetProfiles } from '../data/mockData';

const GamificationContext = createContext();

export const GamificationProvider = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('abtalks_profile');
    return saved ? { ...mockUserProfile, ...JSON.parse(saved) } : mockUserProfile;
  });

  const [journey, setJourney] = useState(() => {
    const saved = localStorage.getItem('abtalks_journey');
    return saved ? JSON.parse(saved) : mockJourneyTimeline;
  });

  const [achievements, setAchievements] = useState(() => {
    const saved = localStorage.getItem('abtalks_achievements');
    return saved ? JSON.parse(saved) : mockAchievements;
  });

  const [activityLogs, setActivityLogs] = useState(() => {
    const saved = localStorage.getItem('abtalks_activity');
    return saved ? JSON.parse(saved) : mockActivityLogs;
  });

  const [dailyRewardClaimed, setDailyRewardClaimed] = useState(() => {
    return localStorage.getItem('abtalks_daily_reward') === 'claimed';
  });

  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationData, setCelebrationData] = useState(null);

  useEffect(() => {
    localStorage.setItem('abtalks_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('abtalks_journey', JSON.stringify(journey));
  }, [journey]);

  useEffect(() => {
    localStorage.setItem('abtalks_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('abtalks_activity', JSON.stringify(activityLogs));
  }, [activityLogs]);

  // Switch preset profile for testing real-world edge cases
  const switchPresetProfile = (presetKey) => {
    if (presetProfiles[presetKey]) {
      const selected = presetProfiles[presetKey];
      setProfile(selected);

      if (presetKey === 'firstDay') {
        setJourney(prev => prev.map(d => ({
          ...d,
          status: d.day === 1 ? 'current' : 'locked'
        })));
        setDailyRewardClaimed(false);
        localStorage.removeItem('abtalks_daily_reward');
      } else if (presetKey === 'missedDay') {
        setJourney(prev => prev.map(d => ({
          ...d,
          status: d.day <= 10 ? 'completed' : d.day === 11 ? 'locked' : d.day === 12 ? 'current' : 'locked'
        })));
      } else if (presetKey === 'active') {
        setJourney(mockJourneyTimeline);
      }
    }
  };

  // Recover streak from missed day alert
  const recoverStreakWithShield = () => {
    if (profile.streakFreezeCount > 0) {
      setProfile(prev => ({
        ...prev,
        streak: prev.longestStreak > 0 ? prev.longestStreak : 7,
        missedYesterday: false,
        streakFreezeCount: prev.streakFreezeCount - 1,
        streakFreezeActive: true,
      }));
    } else {
      setProfile(prev => ({
        ...prev,
        streak: 1,
        missedYesterday: false,
      }));
    }
  };

  // Claim Daily Reward (+50 XP)
  const claimDailyReward = () => {
    if (dailyRewardClaimed) return;
    const addedXp = 50;
    setProfile(prev => {
      const newXp = (prev.xp || 0) + addedXp;
      let newLevel = prev.level || 1;
      if (newXp >= (prev.xpToNextLevel || 500)) {
        newLevel += 1;
      }
      return {
        ...prev,
        xp: newXp,
        level: newLevel
      };
    });
    setDailyRewardClaimed(true);
    localStorage.setItem('abtalks_daily_reward', 'claimed');
    
    const newLog = {
      id: Date.now(),
      type: "reward",
      text: "Claimed Daily Bonus Reward (+50 XP)",
      time: "Just now",
      icon: "🎁"
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // Toggle Streak Freeze
  const toggleStreakFreeze = () => {
    if ((profile.streakFreezeCount || 0) <= 0 && !profile.streakFreezeActive) return;
    setProfile(prev => {
      if (prev.streakFreezeActive) {
        return { ...prev, streakFreezeActive: false };
      } else {
        return {
          ...prev,
          streakFreezeActive: true,
          streakFreezeCount: Math.max(0, (prev.streakFreezeCount || 1) - 1)
        };
      }
    });
  };

  // Submit Challenge Day
  const submitChallenge = (dayNum = 12, repoUrl = '', linkedinUrl = '') => {
    const dayObj = journey.find(d => d.day === dayNum);
    const wasAlreadyCompleted = dayObj?.status === 'completed';

    const earnedXp = wasAlreadyCompleted ? 25 : 100;
    const newStreak = wasAlreadyCompleted ? (profile.streak || 12) : (profile.streak || 12) + 1;
    const newCompletedDays = wasAlreadyCompleted ? (profile.totalCompletedDays || 11) : (profile.totalCompletedDays || 11) + 1;

    setJourney(prev =>
      prev.map(d => {
        if (d.day === dayNum) {
          return { ...d, status: 'completed' };
        }
        if (d.day === dayNum + 1 && d.status === 'locked') {
          return { ...d, status: 'current' };
        }
        return d;
      })
    );

    let unlockedBadge = null;
    setAchievements(prev =>
      prev.map(a => {
        if (a.id === 'a4' && !a.unlocked) {
          unlockedBadge = a.title;
          return { ...a, unlocked: true, unlockedAt: 'Just now' };
        }
        return a;
      })
    );

    setProfile(prev => {
      const totalXp = (prev.xp || 1850) + earnedXp;
      let newLevel = prev.level || 5;
      let newXpToNext = prev.xpToNextLevel || 2500;
      if (totalXp >= newXpToNext) {
        newLevel += 1;
        newXpToNext += 1000;
      }
      return {
        ...prev,
        xp: totalXp,
        level: newLevel,
        xpToNextLevel: newXpToNext,
        streak: newStreak,
        longestStreak: Math.max(prev.longestStreak || 15, newStreak),
        totalCompletedDays: newCompletedDays,
        weeklyProgress: Math.min(prev.weeklyGoal || 7, (prev.weeklyProgress || 6) + 1),
        missedYesterday: false,
      };
    });

    const newLog = {
      id: Date.now(),
      type: "challenge",
      text: `Submitted Day ${dayNum} Challenge`,
      time: "Just now",
      xp: `+${earnedXp} XP`
    };
    setActivityLogs(prev => [newLog, ...prev]);

    setCelebrationData({
      day: dayNum,
      xpEarned: earnedXp,
      newStreak: newStreak,
      unlockedBadge: unlockedBadge || "Consistent Builder",
      repoUrl,
      linkedinUrl
    });
    setShowCelebration(true);
  };

  const closeCelebration = () => {
    setShowCelebration(false);
    setCelebrationData(null);
  };

  return (
    <GamificationContext.Provider
      value={{
        profile,
        journey,
        achievements,
        leaderboard: mockLeaderboard,
        activityLogs,
        dailyRewardClaimed,
        claimDailyReward,
        toggleStreakFreeze,
        submitChallenge,
        showCelebration,
        celebrationData,
        closeCelebration,
        switchPresetProfile,
        recoverStreakWithShield
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
};

export const useGamification = () => useContext(GamificationContext);
