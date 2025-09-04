import { useEffect, useRef, useState } from 'react';

export const useBreathingLogic = (isBreathing: boolean) => {
  const [breathCount, setBreathCount] = useState(0);
  const intervalRef = useRef<number | null>(null); // Изменено на number

  useEffect(() => {
    if (isBreathing) {
      // Сбрасываем счетчик при начале дыхания
      setBreathCount(0);
      
      intervalRef.current = window.setInterval(() => { // Добавлено window.
        setBreathCount((prev) => {
          // 42 секунды = 3 цикла по 14 секунд
          if (prev >= 41) { // 41 потому что начинаем с 0
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
            }
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      // Останавливаем дыхание
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isBreathing]);

  const getBreathPhase = () => {
    const cyclePosition = breathCount % 14;
    if (cyclePosition < 4) return "Вдох";
    if (cyclePosition < 8) return "Задержка";
    return "Выдох";
  };

  const getBreathSize = () => {
    const cyclePosition = breathCount % 14;
    if (cyclePosition < 4) return 60 + cyclePosition * 15;
    if (cyclePosition < 8) return 120;
    return 120 - (cyclePosition - 7) * 15;
  };

  const getPhaseColor = () => {
    const phase = getBreathPhase();
    if (phase === "Вдох") return "#3B82F6";
    if (phase === "Задержка") return "#8B5CF6";
    return "#10B981";
  };

  return {
    breathCount,
    getBreathPhase,
    getBreathSize,
    getPhaseColor,
  };
};