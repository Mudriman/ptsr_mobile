import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface LightVisualizationProps {
  techniqueId: string;
  mode?: string;
  protocolId?: string;
  currentIndex?: number;
  onComplete?: () => void;
}

const { width, height } = Dimensions.get('window');

const lightStages = [
  {
    stage: 1,
    title: 'Подготовка',
    instruction: 'Сядьте удобно. Закройте глаза. Сделайте 3 глубоких вдоха.',
    emoji: '🧘',
    color: '#8B5CF6'
  },
  {
    stage: 2, 
    title: 'Теплый свет',
    instruction: 'Представьте теплый золотой свет над головой.',
    emoji: '💛',
    color: '#F59E0B'
  },
  {
    stage: 3,
    title: 'Распространение света',
    instruction: 'Свет медленно стекает вниз, наполняя все тело теплом и покоем.',
    emoji: '✨',
    color: '#FBBF24'
  },
  {
    stage: 4,
    title: 'Исцеляющее свечение',
    instruction: 'Свет становится ярче, растворяя напряжение и тревогу.',
    emoji: '🌟',
    color: '#FCD34D'
  },
  {
    stage: 5,
    title: 'Завершение', 
    instruction: 'Постепенно возвращайтесь в настоящее, сохраняя ощущение покоя.',
    emoji: '🕊️',
    color: '#10B981'
  }
];

export const LightVisualization: React.FC<LightVisualizationProps> = ({
  techniqueId,
  mode,
  protocolId,
  currentIndex = 0,
  onComplete
}) => {
  const [currentStage, setCurrentStage] = useState(0);

  const currentStageData = lightStages[currentStage];
  const isLastStage = currentStage === lightStages.length - 1;

  const handleNext = () => {
    if (!isLastStage) {
      setCurrentStage(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  const handlePrevious = () => {
    if (currentStage > 0) {
      setCurrentStage(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    onComplete?.();
  };

  return (
    <View style={[styles.container, { backgroundColor: `${currentStageData.color}15` }]}>
      {/* Прогресс */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Этап {currentStage + 1} из {lightStages.length}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { 
                width: `${((currentStage + 1) / lightStages.length) * 100}%`,
                backgroundColor: currentStageData.color
              }
            ]} 
          />
        </View>
      </View>

      {/* Основной контент */}
      <View style={styles.content}>
        <Text style={[styles.stageEmoji, { color: currentStageData.color }]}>
          {currentStageData.emoji}
        </Text>
        
        <Text style={styles.stageTitle}>{currentStageData.title}</Text>
        
        <Text style={styles.instruction}>
          {currentStageData.instruction}
        </Text>
      </View>

      {/* Управление */}
      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={handlePrevious}
          disabled={currentStage === 0}
        >
          <Text style={styles.buttonText}>Назад</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: currentStageData.color }]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>
            {isLastStage ? 'Завершить' : 'Далее'}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.completeButton]}
          onPress={handleComplete}
        >
          <Text style={styles.buttonText}>Пропустить</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: width * 0.05,
    backgroundColor: '#FFFFFF',
  },
  progressContainer: {
    marginBottom: height * 0.03,
  },
  progressText: {
    fontSize: width * 0.04,
    color: '#6B7280',
    marginBottom: height * 0.01,
    textAlign: 'center',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: width * 0.03,
  },
  stageEmoji: {
    fontSize: width * 0.2,
    marginBottom: height * 0.02,
  },
  stageTitle: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: height * 0.02,
    textAlign: 'center',
  },
  instruction: {
    fontSize: width * 0.045,
    textAlign: 'center',
    color: '#374151',
    lineHeight: width * 0.06,
  },
  controls: {
    flexDirection: 'row',
    gap: width * 0.02,
    justifyContent: 'space-between',
    marginTop: height * 0.02,
  },
  button: {
    flex: 1,
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.02,
    borderRadius: 12,
    alignItems: 'center',
    minHeight: height * 0.06,
    justifyContent: 'center',
  },
  secondaryButton: {
    backgroundColor: '#6B7280',
  },
  completeButton: {
    backgroundColor: '#EF4444',
  },
  buttonText: {
    color: 'white',
    fontSize: width * 0.035,
    fontWeight: '600',
    textAlign: 'center',
  },
});