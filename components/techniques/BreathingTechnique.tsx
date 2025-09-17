import { TechniqueInteractiveProps } from '@/lib/data';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Разные дыхательные техники
const breathingTechniques = {
  boxBreathing: {
    name: 'Квадратное дыхание',
    description: '4-4-4-4: равные фазы для спокойствия и концентрации',
    phases: [
      { phase: 'Вдох', duration: 4000, color: '#10B981', instruction: 'Глубоко вдохните', emoji: '🟢' },
      { phase: 'Задержка', duration: 4000, color: '#F59E0B', instruction: 'Задержите дыхание', emoji: '🟡' },
      { phase: 'Выдох', duration: 4000, color: '#EF4444', instruction: 'Медленно выдохните', emoji: '🔴' },
      { phase: 'Пауза', duration: 4000, color: '#6366F1', instruction: 'Расслабьтесь', emoji: '🔵' }
    ],
    cycles: 5
  },
  relaxationBreathing: {
    name: 'Расслабляющее дыхание',
    description: '4-7-8: для быстрого расслабления и засыпания',
    phases: [
      { phase: 'Вдох', duration: 4000, color: '#10B981', instruction: 'Глубоко вдохните', emoji: '🟢' },
      { phase: 'Задержка', duration: 7000, color: '#F59E0B', instruction: 'Задержите дыхание', emoji: '🟡' },
      { phase: 'Выдох', duration: 8000, color: '#EF4444', instruction: 'Медленно выдохните', emoji: '🔴' }
    ],
    cycles: 4
  },
  energyBreathing: {
    name: 'Энергетическое дыхание',
    description: '2-1-2: для бодрости и энергии',
    phases: [
      { phase: 'Вдох', duration: 2000, color: '#10B981', instruction: 'Быстро вдохните', emoji: '🟢' },
      { phase: 'Задержка', duration: 1000, color: '#F59E0B', instruction: 'Короткая пауза', emoji: '🟡' },
      { phase: 'Выдох', duration: 2000, color: '#EF4444', instruction: 'Активно выдохните', emoji: '🔴' }
    ],
    cycles: 10
  }
};

type TechniqueKey = keyof typeof breathingTechniques;

export const BreathingTechnique: React.FC<TechniqueInteractiveProps> = ({ onUpdate }) => {
  const [currentTechnique, setCurrentTechnique] = useState<TechniqueKey>('boxBreathing');
  const [currentPhase, setCurrentPhase] = useState<number>(-1);
  const [currentCycle, setCurrentCycle] = useState<number>(1);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);

  const technique = breathingTechniques[currentTechnique];

  useEffect(() => {
    if (!isRunning || currentPhase < 0) return;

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
              // Упражнение завершено
              setIsRunning(false);
              setCurrentPhase(-2);
            }
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentPhase, currentCycle, isRunning, onUpdate, technique]);

  const startExercise = () => {
    setIsRunning(true);
    setCurrentPhase(0);
    setCurrentCycle(1);
  };

  const stopExercise = () => {
    setIsRunning(false);
    setCurrentPhase(-1);
    setTimeLeft(0);
    setCurrentCycle(1);
  };

  const resetExercise = () => {
    setIsRunning(false);
    setCurrentPhase(-1);
    setTimeLeft(0);
    setCurrentCycle(1);
  };

  const selectTechnique = (tech: TechniqueKey) => {
    setCurrentTechnique(tech);
    resetExercise();
  };

  // Экран завершения
  if (currentPhase === -2) {
    return (
      <View style={styles.container}>
        <Text style={styles.completionTitle}>Упражнение завершено! 🎉</Text>
        <Text style={styles.completionText}>
          Вы выполнили {technique.cycles} циклов {technique.name.toLowerCase()}.
          Вы должны ощущать лёгкость, спокойствие и расслабление.
        </Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.repeatButton]} onPress={startExercise}>
            <Text style={styles.buttonText}>Повторить</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.exitButton]} onPress={resetExercise}>
            <Text style={styles.buttonText}>Выйти</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Экран выбора техники
  if (currentPhase === -1) {
    return (
      <View style={styles.container}>
        <Text style={styles.instructionTitle}>Выберите технику дыхания</Text>
        
        <View style={styles.techniquesContainer}>
          {Object.entries(breathingTechniques).map(([key, tech]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.techniqueButton,
                currentTechnique === key && styles.selectedTechnique
              ]}
              onPress={() => selectTechnique(key as TechniqueKey)}
            >
              <Text style={styles.techniqueName}>{tech.name}</Text>
              <Text style={styles.techniqueDescription}>{tech.description}</Text>
              <Text style={styles.techniqueDetails}>
                {tech.phases.map(p => p.duration / 1000 + 'с').join('-')} • {tech.cycles} циклов
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.selectedTechniqueTitle}>Выбрано: {technique.name}</Text>
        <Text style={styles.instructionText}>{technique.description}</Text>

        <TouchableOpacity style={styles.button} onPress={startExercise}>
          <Text style={styles.buttonText}>Начать упражнение</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Экран выполнения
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

      <TouchableOpacity style={[styles.button, styles.runningButton]} onPress={stopExercise}>
        <Text style={styles.buttonText}>Остановить</Text>
      </TouchableOpacity>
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
  instructionTitle: { 
    fontSize: 28, 
    fontWeight: '700', 
    marginBottom: 20, 
    textAlign: 'center', 
    color: '#1E293B' 
  },
  techniquesContainer: {
    width: '100%',
    marginBottom: 20,
  },
  techniqueButton: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0'
  },
  selectedTechnique: {
    borderColor: '#3B82F6',
    backgroundColor: '#EFF6FF'
  },
  techniqueName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4
  },
  techniqueDescription: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4
  },
  techniqueDetails: {
    fontSize: 12,
    color: '#94A3B8'
  },
  selectedTechniqueTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3B82F6',
    marginBottom: 8
  },
  instructionText: { 
    fontSize: 16, 
    textAlign: 'center', 
    marginBottom: 30, 
    color: '#64748B', 
    lineHeight: 24 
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
  },
  button: { 
    padding: 16, 
    backgroundColor: '#2563EB', 
    borderRadius: 8, 
    minWidth: 200, 
    alignItems: 'center' 
  },
  runningButton: { 
    backgroundColor: '#EF4444' 
  },
  repeatButton: { 
    backgroundColor: '#10B981', 
    marginRight: 10 
  },
  exitButton: { 
    backgroundColor: '#64748B' 
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 16 
  },
  buttonRow: { 
    flexDirection: 'row', 
    marginTop: 20 
  },
  completionTitle: { 
    fontSize: 28, 
    fontWeight: '700', 
    marginBottom: 20, 
    textAlign: 'center', 
    color: '#10B981' 
  },
  completionText: { 
    fontSize: 16, 
    textAlign: 'center', 
    marginBottom: 30, 
    color: '#475569', 
    lineHeight: 24 
  },
});