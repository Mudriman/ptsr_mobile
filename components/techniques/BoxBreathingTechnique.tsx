import React, { useEffect, useState } from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface BoxBreathingProps {
  techniqueId: string;
  onComplete?: () => void;
}

const phases = [
  { emoji: '🟢', action: 'Вдох', duration: 4 },
  { emoji: '🟡', action: 'Задержка', duration: 4 },
  { emoji: '🔴', action: 'Выдох', duration: 4 },
  { emoji: '🔵', action: 'Пауза', duration: 4 }
];

const TOTAL_CYCLES = 4;

const { width, height } = Dimensions.get('window');

export const SimpleBoxBreathing: React.FC<BoxBreathingProps> = ({ techniqueId, onComplete }) => {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(phases[0].duration);
  const [isRunning, setIsRunning] = useState(true);
  const [completedCycles, setCompletedCycles] = useState(0);

  const currentPhase = phases[currentPhaseIndex];
  const isLastCycle = completedCycles >= TOTAL_CYCLES;

  useEffect(() => {
    if (!isRunning || isLastCycle) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev > 1) return prev - 1;

        // Переход к следующей фазе
        const nextIndex = (currentPhaseIndex + 1) % phases.length;
        setCurrentPhaseIndex(nextIndex);
        
        // Если завершили цикл (вернулись к первой фазе)
        if (nextIndex === 0) {
          const newCycles = completedCycles + 1;
          setCompletedCycles(newCycles);
          
          if (newCycles >= TOTAL_CYCLES) {
            setIsRunning(false);
            onComplete?.();
            return 0;
          }
        }
        
        return phases[nextIndex].duration;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentPhaseIndex, isRunning, completedCycles, isLastCycle, onComplete]);

  const togglePause = () => setIsRunning(!isRunning);

  const reset = () => {
    setCurrentPhaseIndex(0);
    setTimeLeft(phases[0].duration);
    setCompletedCycles(0);
    setIsRunning(true);
  };

  // Автоматически завершаем без отдельного экрана
  if (isLastCycle) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.emoji}>✅</Text>
        <Text style={styles.action}>Готово!</Text>
        <Text style={styles.completionText}>
          Вы завершили {TOTAL_CYCLES} циклов
        </Text>
        <TouchableOpacity style={styles.button} onPress={reset}>
          <Text style={styles.buttonText}>Повторить</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.cycleCounter}>
        Цикл дыхания: {completedCycles + 1}/{TOTAL_CYCLES}
      </Text>
      
      <Text style={styles.emoji}>{currentPhase.emoji}</Text>
      <Text style={styles.action}>{currentPhase.action}</Text>
      <Text style={styles.count}>{timeLeft}</Text>
      
      <View style={styles.controls}>
        <TouchableOpacity style={styles.button} onPress={togglePause}>
          <Text style={styles.buttonText}>
            {isRunning ? 'Пауза' : 'Продолжить'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={reset}>
          <Text style={styles.buttonText}>Сбросить</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    backgroundColor: 'transparent',
  },
  cycleCounter: {
    fontSize: width * 0.04,
    color: '#6B7280',
    marginBottom: height * 0.02,
    marginTop: height * 0.02
  },
  emoji: {
    fontSize: width * 0.25,
    marginBottom: height * 0.02,
  },
  action: {
    fontSize: width * 0.07,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: height * 0.01,
  },
  count: {
    fontSize: width * 0.2,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: height * 0.04,
  },
  completionText: {
    fontSize: width * 0.045,
    color: '#4B5563',
    textAlign: 'center',
    marginVertical: height * 0.02,
  },
  controls: {
    flexDirection: 'row',
    gap: width * 0.03,
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: width * 0.05,
    paddingVertical: height * 0.015,
    borderRadius: 8,
    minWidth: width * 0.25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: width * 0.04,
    fontWeight: '600',
    textAlign: 'center',
  },
});