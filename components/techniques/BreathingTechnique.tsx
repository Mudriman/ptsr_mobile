import { TechniqueInteractiveProps } from '@/lib/data';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const breathingTechniques = {
  boxBreathing: {
    name: 'Квадратное дыхание',
    phases: [
      { phase: 'Вдох', duration: 4000, color: '#10B981', instruction: 'Глубоко вдохните', emoji: '🟢' },
      { phase: 'Задержка', duration: 4000, color: '#F59E0B', instruction: 'Задержите дыхание', emoji: '🟡' },
      { phase: 'Выдох', duration: 4000, color: '#EF4444', instruction: 'Медленно выдохните', emoji: '🔴' },
      { phase: 'Пауза', duration: 4000, color: '#6366F1', instruction: 'Расслабьтесь', emoji: '🔵' }
    ],
    cycles: 3
  }
};

export const BreathingTechnique: React.FC<TechniqueInteractiveProps> = ({ 
  onComplete = () => {},
  onUpdate 
}) => {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const technique = breathingTechniques.boxBreathing;

  useEffect(() => {
    if (!isRunning) return;

    const phase = technique.phases[currentPhase];
    setTimeLeft(phase.duration / 1000);
    
    onUpdate?.({ 
      phase: phase.phase, 
      color: phase.color, 
      cycle: currentCycle, 
      totalCycles: technique.cycles 
    });

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Переход к следующей фазе или циклу
          if (currentPhase < technique.phases.length - 1) {
            setCurrentPhase(currentPhase + 1);
          } else {
            // Конец цикла
            if (currentCycle < technique.cycles) {
              setCurrentCycle(currentCycle + 1);
              setCurrentPhase(0);
            } else {
              // Упражнение завершено - ВЫЗЫВАЕМ onComplete
              setIsRunning(false);
              onComplete();
              return 0;
            }
          }
          return technique.phases[currentPhase].duration / 1000;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentPhase, currentCycle, isRunning, onComplete, onUpdate, technique]);

  const currentPhaseData = technique.phases[currentPhase];
  
  return (
    <View style={styles.container}>
      <Text style={styles.cycleCounter}>
        Цикл: {currentCycle}/{technique.cycles}
      </Text>

      <Text style={[styles.phaseEmoji, { color: currentPhaseData.color }]}>
        {currentPhaseData.emoji}
      </Text>

      <Text style={[styles.phaseInstruction, { color: currentPhaseData.color }]}>
        {currentPhaseData.instruction}
      </Text>

      <Text style={styles.timer}>
        {timeLeft} сек
      </Text>

      <View style={styles.progressContainer}>
        {technique.phases.map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressDot,
              index === currentPhase && { backgroundColor: currentPhaseData.color },
              index < currentPhase && { backgroundColor: '#94A3B8' }
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#F8FAFC', 
    padding: 20 
  },
  cycleCounter: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 20
  },
  phaseEmoji: {
    fontSize: 64,
    marginBottom: 20
  },
  phaseInstruction: { 
    fontSize: 32, 
    fontWeight: '700', 
    marginBottom: 20,
    textAlign: 'center'
  },
  timer: {
    fontSize: 48,
    fontWeight: '300',
    color: '#475569',
    marginBottom: 30
  },
  progressContainer: {
    flexDirection: 'row',
    marginBottom: 40,
    gap: 10
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E2E8F0'
  }
});