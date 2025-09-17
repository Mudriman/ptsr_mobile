export interface Achievement {
  id: string;
  icon: string;
  label: string;
  description: string;
  completed: boolean;
  progress?: number;
  target?: number;
  color: string;
  type: 'binary' | 'progress';
  category: 'learning' | 'consistency' | 'mastery' | 'community';
}

export interface AchievementCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const achievementCategories: AchievementCategory[] = [
  {
    id: 'learning',
    name: 'Обучение',
    icon: 'book',
    color: '#6366F1'
  },
  {
    id: 'consistency',
    name: 'Регулярность',
    icon: 'calendar',
    color: '#10B981'
  },
  {
    id: 'mastery',
    name: 'Мастерство',
    icon: 'Trophy',
    color: '#F59E0B'
  },
  {
    id: 'community',
    name: 'Сообщество',
    icon: 'team',
    color: '#EC4899'
  }
];

export const defaultAchievements: Achievement[] = [
  // Обучение
  {
    id: 'first_lesson',
    icon: 'book',
    label: 'Первый урок',
    description: 'Пройдите первый урок',
    completed: true,
    color: '#6366F1',
    type: 'binary',
    category: 'learning'
  },
  {
    id: '5_lessons',
    icon: 'book',
    label: '5 уроков',
    description: 'Пройдите 5 уроков',
    completed: true,
    progress: 5,
    target: 5,
    color: '#6366F1',
    type: 'progress',
    category: 'learning'
  },
  {
    id: '10_lessons',
    icon: 'book',
    label: '10 уроков',
    description: 'Пройдите 10 уроков',
    completed: false,
    progress: 7,
    target: 10,
    color: '#6366F1',
    type: 'progress',
    category: 'learning'
  },

  // Регулярность
  {
    id: '3_days_streak',
    icon: 'calendar',
    label: '3 дня подряд',
    description: 'Заходите 3 дня подряд',
    completed: true,
    color: '#10B981',
    type: 'binary',
    category: 'consistency'
  },
  {
    id: '7_days_streak',
    icon: 'calendar',
    label: 'Неделя',
    description: 'Заходите 7 дней подряд',
    completed: false,
    progress: 5,
    target: 7,
    color: '#10B981',
    type: 'progress',
    category: 'consistency'
  },

  // Мастерство
  {
    id: 'tools_master',
    icon: 'tool',
    label: 'Инструменты',
    description: 'Используйте 5 разных инструментов',
    completed: true,
    progress: 5,
    target: 5,
    color: '#F59E0B',
    type: 'progress',
    category: 'mastery'
  }
];