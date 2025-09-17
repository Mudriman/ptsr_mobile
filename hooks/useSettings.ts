// hooks/useSettings.ts
import { defaultSettings, defaultStats, SettingItem } from '@/lib/settingsData';
import { useState } from 'react';

export const useSettings = () => {
  const [settings, setSettings] = useState<SettingItem[]>(defaultSettings);
  const [stats] = useState(defaultStats);

  const updateSetting = (id: string, updates: Partial<SettingItem>) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id ? { ...setting, ...updates } : setting
    ));
  };

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id && setting.toggle 
        ? { ...setting, enabled: !setting.enabled }
        : setting
    ));
  };

  const getSetting = (id: string) => {
    return settings.find(setting => setting.id === id);
  };

  return {
    settings,
    stats,
    updateSetting,
    toggleSetting,
    getSetting
  };
};