import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, Vibration, View } from 'react-native';

const phases = [
  { 
    phase: 'Сканирование тела', 
    duration: 20, 
    instruction: 'Обрати внимание на плечи, шею и руки\nРасслабь напряженные мышцы', 
    color: '#10B981',
    emoji: '🔍'
  },
  { 
    phase: 'Дыхание', 
    duration: 12, 
    instruction: 'Вдох 4 сек → задержка 2 сек → выдох 6 сек\nДыши глубоко и медленно', 
    color: '#F59E0B',
    emoji: '🌬️'
  },
  { 
    phase: 'Дыхание', 
    duration: 12, 
    instruction: 'Вдох 4 сек → задержка 2 сек → выдох 6 сек\nПродолжай ритмичное дыхание', 
    color: '#F59E0B',
    emoji: '🌬️'
  },
  { 
    phase: 'Расслабление', 
    duration: 30, 
    instruction: 'Сфокусируйся на дыхании\nПредставь спокойное место', 
    color: '#6366F1',
    emoji: '🧘'
  },
];

const TOTAL_DURATION = phases.reduce((sum, p) => sum + p.duration, 0);

export const EmergencyRelaxTechnique = () => {
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(phases[0].duration);
  const [showBreathingHint, setShowBreathingHint] = useState(false);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;

    // Подсказка дыхания для фаз дыхания
    setShowBreathingHint(phases[phaseIndex].phase === 'Дыхание');

    if (timeLeft <= 0) {
      const nextIndex = phaseIndex + 1;
      if (nextIndex >= phases.length) {
        setRunning(false);
        setCompleted(true);
        Vibration.vibrate(100); // Вибрация завершения
        return;
      }
      setPhaseIndex(nextIndex);
      setTimeLeft(phases[nextIndex].duration);
      Vibration.vibrate(50); // Вибрация смены фазы
    }

    timerRef.current = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [running, timeLeft, phaseIndex]);

  const start = () => {
    setRunning(true);
    setCompleted(false);
    setPhaseIndex(0);
    setTimeLeft(phases[0].duration);
  };

  const stop = () => {
    setRunning(false);
    setShowBreathingHint(false);
  };

  const reset = () => {
    setRunning(false);
    setCompleted(false);
    setPhaseIndex(0);
    setTimeLeft(phases[0].duration);
    setShowBreathingHint(false);
  };

  // Анимация пульсации для подсказки дыхания
  const BreathingHint = () => (
    <View style={styles.breathingContainer}>
      <View style={[styles.breathingCircle, { backgroundColor: phases[phaseIndex].color }]} />
      <Text style={styles.breathingText}>Вдох → Задержка → Выдох</Text>
    </View>
  );

  if (completed) {
    return (
      <View style={styles.container}>
        <Text style={styles.completionTitle}>Упражнение завершено! 🎉</Text>
        <Text style={styles.completionText}>
          Тело расслаблено, дыхание ровное, ум спокоен.{'\n'}
          Постарайтесь сохранить это состояние.
        </Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.repeatButton]} onPress={start}>
            <Text style={styles.buttonText}>Повторить</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.exitButton]} onPress={reset}>
            <Text style={styles.buttonText}>Выйти</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!running) {
    return (
      <View style={styles.container}>
        <Text style={styles.instructionTitle}>🚨 Срочная релаксация</Text>
        <Text style={styles.instructionText}>
          Быстро расслабляет тело и успокаивает разум{'\n'}
          в стрессовой ситуации ({Math.floor(TOTAL_DURATION / 60)} мин)
        </Text>
        
        <View style={styles.phasesPreview}>
          {phases.map((phase, index) => (
            <View key={index} style={styles.phasePreview}>
              <Text style={[styles.phaseEmoji, { color: phase.color }]}>{phase.emoji}</Text>
              <Text style={styles.phasePreviewText}>
                {phase.phase} ({phase.duration} сек)
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={start}>
          <Text style={styles.buttonText}>Начать срочную релаксацию</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentPhase = phases[phaseIndex];
  const progress = ((TOTAL_DURATION - timeLeft - phases.slice(0, phaseIndex).reduce((sum, p) => sum + p.duration, 0)) / TOTAL_DURATION) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.progressText}>
        {phaseIndex + 1}/{phases.length}
      </Text>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: currentPhase.color }]} />
      </View>

      <Text style={[styles.phaseEmojiLarge, { color: currentPhase.color }]}>
        {currentPhase.emoji}
      </Text>

      <Text style={[styles.phaseInstruction, { color: currentPhase.color }]}>
        {currentPhase.instruction}
      </Text>

      <Text style={styles.timerText}>{timeLeft} сек</Text>

      {showBreathingHint && <BreathingHint />}

      <TouchableOpacity style={[styles.button, styles.runningButton]} onPress={stop}>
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
    marginBottom: 16, 
    textAlign: 'center', 
    color: '#DC2626' 
  },
  instructionText: { 
    fontSize: 16, 
    textAlign: 'center', 
    marginBottom: 30, 
    color: '#475569',
    lineHeight: 22 
  },
  phasesPreview: {
    marginBottom: 30,
    width: '100%'
  },
  phasePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8
  },
  phaseEmoji: {
    fontSize: 20,
    marginRight: 12
  },
  phaseEmojiLarge: {
    fontSize: 64,
    marginBottom: 20
  },
  phasePreviewText: {
    fontSize: 14,
    color: '#334155'
  },
  progressText: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 10
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    marginBottom: 30
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  phaseInstruction: { 
    fontSize: 20, 
    fontWeight: '600', 
    marginBottom: 20, 
    textAlign: 'center',
    lineHeight: 28 
  },
  timerText: { 
    fontSize: 48, 
    fontWeight: '700', 
    marginBottom: 30,
    color: '#1E293B' 
  },
  breathingContainer: {
    alignItems: 'center',
    marginBottom: 30
  },
  breathingCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10,
    opacity: 0.8
  },
  breathingText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500'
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
    backgroundColor: '#10B981'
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
    gap: 12,
    marginTop: 20
  },
  completionTitle: { 
    fontSize: 28, 
    fontWeight: '700', 
    marginBottom: 16, 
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