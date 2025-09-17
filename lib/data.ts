import { FeedbackComponent } from '@/components/FeedbackModel';
import { BodyScanTechnique } from '@/components/techniques/BodyScanTechnique';
import { BreathingTechnique } from '@/components/techniques/BreathingTechnique';
import { EmergencyRelaxTechnique } from '@/components/techniques/EmergencyRelaxTechnique';
import { GroundingTechnique } from '@/components/techniques/GroundingTechnique';
import { ComponentType } from 'react';

export interface TechniqueInteractiveProps {
  techniqueId: string;
  onComplete: (data?: any) => void;
  onUpdate?: (data: any) => void;
  isPartOfProtocol?: boolean; 
  protocolData?: Record<string, any>;
}

export type InteractiveComponent = ComponentType<TechniqueInteractiveProps>;

export interface Technique {
  id: string;
  title: string;
  description: string;
  icon: string;
  action: string;
  duration?: string;
  difficulty?: "easy" | "medium" | "hard";
  category?: "breathing" | "meditation" | "emergency";
  component?: InteractiveComponent;
}

export type TechniqueID = keyof typeof techniques;

export const techniques = {
  bodyScan: {
    id: "bodyScan",
    title: "Телесное сканирование",
    description: "Медленно просканируйте вниманием все части тела.",
    icon: "scan-helper",
    action: "Продолжить",
    duration: "5 мин",
    difficulty: "easy",
    category: "breathing",
    component: BodyScanTechnique,
  },
  grounding: {
    id:"grounding",
    title: "Техника заземления",
    description: "5-4-3-2-1: используйте органы чувств для возвращения в настоящее",
    icon: "earth",
    action: "Продолжить",
    duration: "3 мин",
    difficulty: "hard",
    category: "meditation",
    component: GroundingTechnique,
  },
  emergencyRelax: {
    id:"emergencyRelax",
    title: "Срочная релаксация",
    description: "Быстро расслабляет тело при стрессовой ситуации",
    icon: "flash",
    action: "Начать",
    duration: "2 мин",
    difficulty: "medium",
    category: "emergency",
    component: EmergencyRelaxTechnique,
  },
  awareness: {
    id: "awareness",
    title: "Осознание дыхания",
    description: "Сосредоточьтесь на своем дыхании без изменения его ритма.",
    icon: "weather-windy",
    action: "Начать дыхание",
    duration: "5 мин",
    difficulty: "easy",
    category: "breathing",
    component: BreathingTechnique,
  },
  selfPraise: {
    id: "selfPraise",
    title: "Завершение",
    description: "Вы прекрасно справились! Похвалите себя за это.",
    icon: "check-circle",
    action: "Завершить",
    duration: "5 мин",
    difficulty: "easy",
    category: "breathing",
    component:  FeedbackComponent,
  },
} as const satisfies Record<string, Technique>;

export interface Protocol {
  id: string;
  title: string;
  techniques: TechniqueID[];
}

export type ProtocolID = keyof typeof protocols;

export const protocols = {
  sos: {
    id: "sos",
    title: "Экстренный протокол",
    techniques: ["bodyScan", "emergencyRelax", "grounding"],
  },
  panic: {
    id: "panic",
    title: "Паника",
    techniques: ["bodyScan", "emergencyRelax", "grounding"],
  },
  flashback: {
    id: "flashback",
    title: "Флэшбек",
    techniques: ["awareness", "bodyScan", "selfPraise"],
  },
} as const satisfies Record<string, Protocol>;

export interface State {
  title: string;
  description: string;
  iconName: string;
  color: string;
  protocolId: ProtocolID;
}

export const states = [
  {
    title: "Паника",
    description: "Тревога, учащенное сердцебиение, панические атаки",
    iconName: "alert-circle",
    color: "#2563EB",
    protocolId: "panic",
  },
  {
    title: "Флэшбек",
    description: "Воспоминания, дереализация, диссоциация",
    iconName: "brain",
    color: "#059669",
    protocolId: "flashback",
  },
] as const satisfies State[];

// Вспомогательные типы для получения данных
export type TechniqueFromID<T extends TechniqueID> = typeof techniques[T];
export type ProtocolFromID<T extends ProtocolID> = typeof protocols[T];