import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

interface BodyScanTechniqueProps {
  techniqueId: string;
  mode?: string;
  protocolId?: string;
  currentIndex?: number;
  onComplete?: () => void;
}

const bodyParts = [
  { name: 'Стопы', instruction: 'Почувствуйте тепло и тяжесть в стопах. Заметьте, как они касаются поверхности.' },
  { name: 'Лодыжки', instruction: 'Обратите внимание на лодыжки. Расслабьте их, отпустите любое напряжение.' },
  { name: 'Икры', instruction: 'Сосредоточьтесь на икрах. Дышите глубоко, позволяя мышцам расслабиться.' },
  { name: 'Колени', instruction: 'Ощутите колени. Представьте, как они становятся мягкими и подвижными.' },
  { name: 'Бедра', instruction: 'Переместите внимание на бедра. Пусть они станут тяжелыми и спокойными.' },
  { name: 'Таз', instruction: 'Сосредоточьтесь на тазе. Дышите, отпуская напряжение в этой области.' },
  { name: 'Живот', instruction: 'Почувствуйте дыхание в животе. Пусть каждый вдох приносит покой.' },
  { name: 'Грудь', instruction: 'Ощутите движение груди при дыхании. Позвольте ей расширяться свободно.' },
  { name: 'Спина', instruction: 'Обратите внимание на спину. Расслабьте мышцы вдоль позвоночника.' },
  { name: 'Плечи', instruction: 'Позвольте плечам опуститься. Отпустите любое напряжение.' },
  { name: 'Руки', instruction: 'Почувствуйте руки, от плеч до кончиков пальцев. Расслабьте их.' },
  { name: 'Кисти', instruction: 'Сосредоточьтесь на кистях. Ощутите тепло и легкость в пальцах.' },
  { name: 'Шея', instruction: 'Расслабьте шею. Почувствуйте, как напряжение уходит.' },
  { name: 'Лицо', instruction: 'Смягчите мышцы лица. Расслабьте лоб, щеки и челюсть.' },
  { name: 'Голова', instruction: 'Ощутите всю голову. Позвольте ей стать легкой и спокойной.' },
];

export const BodyScanTechnique: React.FC<BodyScanTechniqueProps> = ({ 
  techniqueId,
  mode,
  protocolId,
  currentIndex = 0,
  onComplete
}) => {
  const [currentPart, setCurrentPart] = useState(0);

  const handleComplete = () => {
    onComplete?.();
  };

  const handleNext = () => {
    if (currentPart < bodyParts.length - 1) {
      setCurrentPart(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentPart > 0) {
      setCurrentPart(prev => prev - 1);
    }
  };

  const progress = ((currentPart + 1) / bodyParts.length) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Сканирование тела</Text>
      
      {/* Прогресс бар */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>
      
      <Text style={styles.progressText}>
        {currentPart + 1} из {bodyParts.length}
      </Text>

      <Text style={styles.bodyPartName}>{bodyParts[currentPart].name}</Text>

      <Text style={styles.instruction}>
        {bodyParts[currentPart].instruction}
      </Text>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.controlButton, styles.secondaryButton]}
          onPress={handlePrevious}
          disabled={currentPart === 0}
        >
          <Text style={styles.controlButtonText}>Назад</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.controlButton}
          onPress={handleNext}
        >
          <Text style={styles.controlButtonText}>
            {currentPart === bodyParts.length - 1 ? 'Завершить' : 'Далее'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Кнопка пропуска для быстрого завершения */}
      <TouchableOpacity
        style={[styles.controlButton, styles.skipButton]}
        onPress={handleComplete}
      >
        <Text style={styles.controlButtonText}>Пропустить технику</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 24,
    textAlign: 'center',
  },
  progressContainer: {
    width: width - 48,
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4F46E5',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 32,
    fontWeight: '500',
  },
  timerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    borderWidth: 3,
    borderColor: '#4F46E5',
  },
  timerText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#4F46E5',
  },
  timerLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: -4,
  },
  bodyPartName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#4F46E5',
    marginBottom: 16,
    textAlign: 'center',
  },
  instruction: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  controls: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  controlButton: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#6B7280',
  },
  skipButton: {
    backgroundColor: '#EF4444',
    minWidth: 200,
  },
  controlButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
});