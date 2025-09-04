// types.ts или ProtocolData.ts
export interface ProtocolStep {
  title: string;
  description: string;
  icon: string;
  action: string;
}

export interface Protocols {
  [key: string]: ProtocolStep[];
}

export const protocols = {
  panic: [
    {
      title: "Телесное сканирование",
      description: "Медленно просканируйте вниманием все части тела.",
      icon: "scan-helper",
      action: "Продолжить",
    },
    {
      title: "Заземление",
      description: "Сосредоточьтесь на физических ощущениях. Почувствуйте опору под ногами.",
      icon: "earth",
      action: "Продолжить",
    },
    {
      title: "Техника 5-4-3-2-1",
      description: "Назовите 5 вещей, которые вы видите, 4 вещи, которые вы чувствуете, 3 вещи, которые вы слышите, 2 вещи, которые вы ощущаете запахом, 1 вещь, которую вы чувствуете на вкус.",
      icon: "eye",
      action: "Завершить",
    },
  ],
  general: [
    {
      title: "Осознание дыхания",
      description: "Сосредоточьтесь на своем дыхании без изменения его ритма.",
      icon: "weather-windy",
      action: "Начать",
    },
    {
      title: "Телесное сканирование",
      description: "Медленно просканируйте вниманием все части тела.",
      icon: "scan-helper",
      action: "Продолжить",
    },
    {
      title: "Завершение",
      description: "Вы прекрасно справились! Похвалите себя за это.",
      icon: "check-circle",
      action: "Завершить",
    },
  ],
};
  export const states = [
    {
      title: "Паника",
      description: "Тревога, учащенное сердцебиение, панические атаки",
      iconName: "alert-circle",
      color: "#2563EB",
      type: "panic"
    },
    {
      title: "Флэшбек",
      description: "Воспоминания, дереализация, диссоциация",
      iconName: "brain",
      color: "#059669",
      type: "flashback"
    },
    {
      title: "Гнев",
      description: "Раздражение, агрессия, эмоциональное напряжение",
      iconName: "fire",
      color: "#DC2626",
      type: "anger"
    },
    {
      title: "Тревога",
      description: "Беспокойство, нервозность, ощущение опасности",
      iconName: "alert-octagon",
      color: "#D97706",
      type: "anxiety"
    },
    {
      title: "Подавленность",
      description: "Апатия, усталость, отсутствие энергии",
      iconName: "weather-cloudy",
      color: "#6B7280",
      type: "depression"
    },
  ];