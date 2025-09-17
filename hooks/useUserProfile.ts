// hooks/useUserProfile.ts
import { StatItem } from '@/components/ProfileCard';
import { useState } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  joinDate: Date;
  isOnline: boolean;
  stats: StatItem[];
}
export const useUserProfile = () => {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "Александр",
    email: "alex@example.com",
    joinDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 2 недели назад
    isOnline: true,
    stats: [
      { value: "14", label: "Дней с приложением", trend: "+3" },
      { value: "27", label: "Сессий помощи", trend: "+12" },
      { value: "38%", label: "Снижение тревоги", trend: "+15%" },
    ]
  });

  const getMemberSinceText = () => {
    const diffTime = Math.abs(Date.now() - userProfile.joinDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 7) {
      return `${diffDays} ${getDayText(diffDays)}`;
    } else if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      return `${weeks} ${getWeekText(weeks)}`;
    } else {
      const months = Math.floor(diffDays / 30);
      return `${months} ${getMonthText(months)}`;
    }
  };

  const getDayText = (days: number) => {
    if (days === 1) return 'день';
    if (days >= 2 && days <= 4) return 'дня';
    return 'дней';
  };

  const getWeekText = (weeks: number) => {
    if (weeks === 1) return 'неделя';
    if (weeks >= 2 && weeks <= 4) return 'недели';
    return 'недель';
  };

  const getMonthText = (months: number) => {
    if (months === 1) return 'месяц';
    if (months >= 2 && months <= 4) return 'месяца';
    return 'месяцев';
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...updates }));
  };

  const updateStat = (index: number, newValue: string) => {
    setUserProfile(prev => {
      const newStats = [...prev.stats];
      newStats[index] = { ...newStats[index], value: newValue };
      return { ...prev, stats: newStats };
    });
  };

  return {
    userProfile,
    memberSince: getMemberSinceText(),
    updateProfile,
    updateStat
  };
};