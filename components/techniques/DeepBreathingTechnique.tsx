import React, { useEffect, useState } from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface DeepBreathingProps {
  techniqueId: string;
  mode?: string;
  protocolId?: string;
  currentIndex?: number;
  onComplete?: () => void;
}

const { width, height } = Dimensions.get('window');
const BREATH_DURATION = 6;

export const SimpleDeepBreathing: React.FC<DeepBreathingProps> = ({ 
  techniqueId,
  mode,
  protocolId,
  currentIndex = 0,
  onComplete
}) => {
  const [isInhaling, setIsInhaling] = useState(true);
  const [count, setCount] = useState(BREATH_DURATION);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setCount(prev => {
        if (prev > 1) return prev - 1;
        
        // Переключаем фазу дыхания
        setIsInhaling(!isInhaling);
        return BREATH_DURATION;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isInhaling, isRunning]);

  const togglePause = () => setIsRunning(!isRunning);

  const handleComplete = () => {
    onComplete?.();
  };

  return (
    <SafeAreaView style={[styles.container]}>
      <Text style={styles.emoji}>{isInhaling ? '🟢' : '🔴'}</Text>
      <Text style={styles.action}>{isInhaling ? 'Вдох' : 'Выдох'}</Text>
      <Text style={styles.count}>{count}</Text>
      <Text style={styles.instruction}>
        {isInhaling ? 'Медленно вдыхайте' : 'Медленно выдыхайте'}
      </Text>
      
      <View style={styles.controls}>
        <TouchableOpacity style={styles.button} onPress={togglePause}>
          <Text style={styles.buttonText}>
            {isRunning ? 'Пауза' : 'Продолжить'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.completeButton]} 
          onPress={handleComplete}
        >
          <Text style={styles.buttonText}>Завершить</Text>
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
    padding: width * 0.05,
  },
  emoji: {
    fontSize: width * 0.2,
    marginBottom: height * 0.03,
  },
  action: {
    fontSize: width * 0.08,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: height * 0.02,
  },
  count: {
    fontSize: width * 0.15,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: height * 0.02,
  },
  instruction: {
    fontSize: width * 0.045,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: height * 0.05,
  },
  controls: {
    flexDirection: 'row',
    gap: width * 0.03,
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.015,
    borderRadius: 12,
    minWidth: width * 0.25,
    alignItems: 'center',
  },
  completeButton: {
    backgroundColor: '#EF4444',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: width * 0.04,
    fontWeight: '600',
  },
});