import { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface GroundingTechniqueProps {
  techniqueId: string;
  mode?: string;
  protocolId?: string;
  currentIndex?: number;
  onComplete?: () => void;
}

const { width, height } = Dimensions.get('window');

const groundingSteps = [
  {
    step: 1,
    title: '5 вещей, которые видите',
    instruction: 'Посмотрите вокруг и назовите 5 вещей, которые вы видите',
    examples: 'окно, книга, растение, лампа, ручка',
    emoji: '👀',
    color: '#3B82F6'
  },
  {
    step: 2,
    title: '4 вещи, которые чувствуете',
    instruction: 'Прикоснитесь и назовите 4 вещи, которые вы ощущаете',
    examples: 'текстура стола, температура воздуха, одежда на теле, поверхность стула',
    emoji: '✋',
    color: '#10B981'
  },
  {
    step: 3,
    title: '3 звука, которые слышите',
    instruction: 'Прислушайтесь и назовите 3 звука вокруг',
    examples: 'гул компьютера, шум за окном, собственное дыхание',
    emoji: '👂',
    color: '#F59E0B'
  },
  {
    step: 4,
    title: '2 запаха, которые чувствуете',
    instruction: 'Вдохните и назовите 2 запаха',
    examples: 'свежий воздух, запах кофе, аромат духов',
    emoji: '👃',
    color: '#8B5CF6'
  },
  {
    step: 5,
    title: '1 вкус, который ощущаете',
    instruction: 'Осознайте 1 вкус во рту',
    examples: 'вкус воды, послевкусие еды, нейтральный вкус',
    emoji: '👅',
    color: '#EF4444'
  }
];

export const GroundingTechnique: React.FC<GroundingTechniqueProps> = ({
  techniqueId,
  mode,
  protocolId,
  currentIndex = 0,
  onComplete
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  const currentStepData = groundingSteps[currentStep];
  const isLastStep = currentStep === groundingSteps.length - 1;

  const handleNext = () => {
    if (!isLastStep) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete?.();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    onComplete?.();
  };

  return (
    <View style={[styles.container, { backgroundColor: `${currentStepData.color}15` }]}>
      {/* Прогресс */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Шаг {currentStep + 1} из {groundingSteps.length}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { 
                width: `${((currentStep + 1) / groundingSteps.length) * 100}%`,
                backgroundColor: currentStepData.color
              }
            ]} 
          />
        </View>
      </View>

      {/* Основной контент */}
      <View style={styles.content}>
        <Text style={[styles.stepEmoji, { color: currentStepData.color }]}>
          {currentStepData.emoji}
        </Text>
        
        <Text style={styles.stepTitle}>
          {currentStepData.title}
        </Text>
        
        <Text style={styles.instruction}>
          {currentStepData.instruction}
        </Text>
        
        <View style={styles.examplesBox}>
          <Text style={styles.examplesText}>{currentStepData.examples}</Text>
        </View>
      </View>

      {/* Управление */}
      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={handlePrevious}
          disabled={currentStep === 0}
        >
          <Text style={styles.buttonText}>Назад</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: currentStepData.color }]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>
            {isLastStep ? 'Завершить' : 'Далее'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: width * 0.05,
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
    paddingHorizontal: width * 0.01,
    marginBottom: height * 0.02,
  },
  stepEmoji: {
    fontSize: width * 0.2,
    marginBottom: height * 0.02,
  },
  stepTitle: {
    fontSize: width * 0.06,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: height * 0.02,
    color: '#1F2937',
  },
  instruction: {
    fontSize: width * 0.045,
    textAlign: 'center',
    color: '#374151',
    marginBottom: height * 0.03,
    lineHeight: width * 0.06,
  },
  examplesBox: {
    backgroundColor: 'white',
    padding: width * 0.04,
    borderRadius: 12,
    width: '100%',
  },
  examplesText: {
    fontSize: width * 0.04,
    color: '#374151',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    gap: width * 0.02,
    justifyContent: 'space-between',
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