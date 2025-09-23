import { BodyScanTechnique } from '@/components/techniques/BodyScanTechnique';
import { SimpleBoxBreathing } from '@/components/techniques/BoxBreathingTechnique';
import { SimpleDeepBreathing } from '@/components/techniques/DeepBreathingTechnique';
import { GroundingTechnique } from '@/components/techniques/GroundingTechnique';
import { LightVisualization } from '@/components/techniques/LightVizualiztionTechnique';
import { ProgressiveRelaxation } from '@/components/techniques/ProgressiveRelax';
import { SafePlace } from '@/components/techniques/SafePlace';
import { SensoryGrounding } from '@/components/techniques/SensorGroundingTechnique';
import { ComponentType } from 'react';

// Упрощаем пропсы - техника сама управляет своей логикой
export interface TechniqueProps {
  techniqueId: string;
  mode?: string;
  protocolId?: string;
  currentIndex?: number;
}

export type TechniqueComponent = ComponentType<TechniqueProps>;

export interface Technique {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  difficulty: "easy" | "medium" | "hard";
  category: "breathing" | "meditation" | "grounding" | "visualization";
  component: TechniqueComponent;
}

export type TechniqueID = keyof typeof techniques;

export const techniques = {
  // Дыхательные техники
  breathing: {
    id: "breathing",
    title: "Глубокое дыхание",
    description: "Медленное глубокое дыхание для успокоения нервной системы",
    icon: "weather-windy",
    duration: "5 мин",
    difficulty: "easy",
    category: "breathing",
    component: SimpleDeepBreathing,
  },
  boxBreathing: {
    id: "boxBreathing",
    title: "Квадратное дыхание",
    description: "Дыхание по схеме 4-4-4-4: вдох, задержка, выдох, пауза",
    icon: "square",
    duration: "3 мин",
    difficulty: "medium",
    category: "breathing",
    component: SimpleBoxBreathing,
  },
  
  // Телесные техники
  bodyScan: {
    id: "bodyScan",
    title: "Телесное сканирование",
    description: "Медленное внимание ко всем частям тела для расслабления",
    icon: "scan-helper",
    duration: "7 мин",
    difficulty: "easy",
    category: "meditation",
    component: BodyScanTechnique,
  },
  progressiveRelaxation: {
    id: "progressiveRelaxation",
    title: "Прогрессивная релаксация",
    description: "Последовательно напрягаем и расслабляем группы мышц",
    icon: "arm-flex",
    duration: "10 мин",
    difficulty: "medium",
    category: "meditation",
    component: ProgressiveRelaxation,
  },
  
  // Заземляющие техники
  grounding: {
    id: "grounding",
    title: "Техника заземления",
    description: "5 вещей вокруг: вижу, слышу, чувствую",
    icon: "earth",
    duration: "3 мин",
    difficulty: "easy",
    category: "grounding",
    component: GroundingTechnique,
  },
  sensoryGrounding: {
    id: "sensoryGrounding",
    title: "Сенсорное заземление",
    description: "Фокусировка на тактильных ощущениях здесь и сейчас",
    icon: "hand-wave",
    duration: "4 мин",
    difficulty: "medium",
    category: "grounding",
    component: SensoryGrounding,
  },
  
  // Визуализации
  safePlace: {
    id: "safePlace",
    title: "Безопасное место",
    description: "Создание мысленного убежища для восстановления спокойствия",
    icon: "home",
    duration: "8 мин",
    difficulty: "hard",
    category: "visualization",
    component: SafePlace,
  },
  lightVisualization: {
    id: "lightVisualization",
    title: "Визуализация света",
    description: "Представление исцеляющего света, наполняющего тело",
    icon: "white-balance-sunny",
    duration: "6 мин",
    difficulty: "medium",
    category: "visualization",
    component: LightVisualization,
  }
} as const;

export interface Protocol {
  id: string;
  title: string;
  description: string;
  techniques: TechniqueID[];
}

export type ProtocolID = keyof typeof protocols;

export const protocols = {
  // Экстренные протоколы
   sos: {
    id: "sos",
    title: "Критическое состояние",
    description: "Протокол экстренной помощи",
    techniques: ["breathing", "grounding"],
  },
  panicAttack: {
    id: "panicAttack",
    title: "Паническая атака",
    description: "Быстрое успокоение при остром приступе тревоги",
    techniques: ["breathing", "grounding"],
  },
  flashback: {
    id: "flashback",
    title: "Флэшбек",
    description: "Выход из диссоциативного состояния",
    techniques: ["grounding", "sensoryGrounding", "bodyScan"],
  },
  dissociation: {
    id: "dissociation",
    title: "Дереализация",
    description: "Возвращение к реальности при ощущении нереальности",
    techniques: ["sensoryGrounding", "5-4-3-2-1", "breathing"],
  },
  
  // Ежедневные практики
  morningCalm: {
    id: "morningCalm",
    title: "Утреннее спокойствие",
    description: "Начало дня с ясностью и балансом",
    techniques: ["breathing", "bodyScan", "lightVisualization"],
  },
  eveningRelax: {
    id: "eveningRelax",
    title: "Вечернее расслабление",
    description: "Снятие напряжения перед сном",
    techniques: ["progressiveRelaxation", "safePlace", "breathing"],
  },
  quickReset: {
    id: "quickReset",
    title: "Быстрый перезапуск",
    description: "5-минутное восстановление в течение дня",
    techniques: ["boxBreathing", "grounding"],
  },
  
  // Терапевтические протоколы
  anxietyRelief: {
    id: "anxietyRelief",
    title: "Снятие тревоги",
    description: "Комплексное снижение уровня тревожности",
    techniques: ["breathing", "bodyScan", "safePlace", "grounding"],
  },
  stressManagement: {
    id: "stressManagement",
    title: "Управление стрессом",
    description: "Техники для ежедневного контроля над стрессом",
    techniques: ["boxBreathing", "progressiveRelaxation", "lightVisualization"],
  }
} as const;

// Простые состояния для быстрого выбора
export interface State {
  title: string;
  description: string;
  icon: string;
  protocolId: ProtocolID;
}

export const states = [
  {
    title: "Паника",
    description: "Учащенное сердцебиение, страх, тревога",
    iconName: "alert-circle",
    color: "#EF4444",
    protocolId: "panicAttack"
  },
  {
    title: "Флэшбек",
    description: "Навязчивые воспоминания, диссоциация",
    iconName: "brain",
    color: "#8B5CF6", 
    protocolId: "flashback"
  },
  {
    title: "Тревога",
    description: "Беспокойство, напряжение, предчувствие",
    iconName: "heart-pulse",
    color: "#F59E0B",
    protocolId: "anxietyRelief"
  },
  {
    title: "Стресс",
    description: "Раздражительность, усталость, напряжение",
    iconName: "lightning-bolt",
    color: "#EC4899",
    protocolId: "stressManagement"
  },
  {
    title: "Утро",
    description: "Начать день спокойно и осознанно",
    iconName: "weather-sunny",
    color: "#10B981",
    protocolId: "morningCalm"
  },
  {
    title: "Вечер",
    description: "Расслабиться и подготовиться ко сну",
    iconName: "moon-waning-crescent",
    color: "#3B82F6", 
    protocolId: "eveningRelax"
  }
] as const;