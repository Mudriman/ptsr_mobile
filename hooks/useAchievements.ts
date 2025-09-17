import { Achievement, defaultAchievements } from '@/lib/achievementsData';
import { useState, useMemo } from 'react';

export const useAchievements = () => {
  const [achievements, setAchievements] = useState<Achievement[]>(defaultAchievements);

  const completedAchievements = useMemo(() => 
    achievements.filter(a => a.completed), 
  [achievements]);

  const inProgressAchievements = useMemo(() => 
    achievements.filter(a => !a.completed), 
  [achievements]);

  const completionPercentage = useMemo(() => 
    Math.round((completedAchievements.length / achievements.length) * 100), 
  [achievements.length, completedAchievements.length]);

  const updateAchievementProgress = (id: string, progress: number) => {
    setAchievements(prev => prev.map(achievement => {
      if (achievement.id === id && achievement.type === 'progress') {
        const completed = progress >= (achievement.target || 0);
        return { ...achievement, progress, completed };
      }
      return achievement;
    }));
  };

  const completeAchievement = (id: string) => {
    setAchievements(prev => prev.map(achievement => 
      achievement.id === id ? { ...achievement, completed: true } : achievement
    ));
  };

  const getAchievement = (id: string) => {
    return achievements.find(a => a.id === id);
  };

  return {
    achievements,
    completedAchievements,
    inProgressAchievements,
    completionPercentage,
    updateAchievementProgress,
    completeAchievement,
    getAchievement
  };
};