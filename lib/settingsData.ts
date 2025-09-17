import { AntDesign } from '@expo/vector-icons';

export interface SettingItem {
  id: string;
  icon: keyof typeof AntDesign.glyphMap;
  title: string;
  description: string;
  toggle?: boolean;
  enabled?: boolean;
  onToggle?: () => void;
  onPress?: () => void;
  color?: string;
}

export interface StatItem {
  label: string;
  value: string;
  trend: string;
}

// Дефолтные настройки
export const defaultSettings: SettingItem[] = [
  {
    id: "notifications",
    icon: "bells",
    title: "Уведомления",
    description: "Напоминания и оповещения",
    toggle: true,
    enabled: true,
    color: "#F59E0B"
  },
  {
    id: "darkMode",
    icon: "rest",
    title: "Тёмная тема",
    description: "Изменить оформление",
    toggle: true,
    enabled: false,
    color: "#6366F1"
  },
  {
    id: "dataSharing",
    icon: "database",
    title: "Анонимная статистика",
    description: "Помочь улучшить приложение",
    toggle: true,
    enabled: true,
    color: "#10B981"
  },
  {
    id: "privacy",
    icon: "Safety",
    title: "Конфиденциальность",
    description: "Управление данными",
    color: "#EF4444"
  },
  {
    id: "about",
    icon: "infocirlceo",
    title: "О приложении",
    description: "Версия и информация",
    color: "#8B5CF6"
  },
  {
    id: "support",
    icon: "customerservice",
    title: "Поддержка",
    description: "Помощь и обратная связь",
    color: "#3B82F6"
  }
];

// Дефолтная статистика
export const defaultStats: StatItem[] = [
  { label: "Дней с приложением", value: "14", trend: "+3" },
  { label: "Сессий помощи", value: "27", trend: "+12" },
  { label: "Снижение тревоги", value: "38%", trend: "+15%" },
];
