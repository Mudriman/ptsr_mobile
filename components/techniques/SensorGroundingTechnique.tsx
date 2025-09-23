import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SensoryFocusProps {
  techniqueId: string;
  mode?: string;
  protocolId?: string;
  currentIndex?: number;
}

const sensoryFocusOptions = [
  {
    id: 'sound',
    title: 'Звуковой фокус',
    emoji: '🔊',
    color: '#3B82F6',
    instructions: [
      'Прислушайтесь к самому громкому звуку',
      'Найдите самый тихий звук', 
      'Определите самый близкий звук',
      'Найдите самый далекий звук',
      'Выделите ритмичный звук'
    ]
  },
  {
    id: 'touch',
    title: 'Тактильный фокус', 
    emoji: '🖐️',
    color: '#10B981',
    instructions: [
      'Ощутите температуру воздуха',
      'Почувствуйте текстуру поверхности',
      'Осознайте вес тела на опоре',
      'Ощутите пульс в запястье',
      'Почувствуйте движение дыхания'
    ]
  },
  {
    id: 'sight',
    title: 'Визуальный фокус',
    emoji: '👁️',
    color: '#F59E0B',
    instructions: [
      'Найдите самый яркий объект',
      'Рассмотрите самый мелкий деталь',
      'Отметьте самый дальний объект',
      'Найдите самый симметричный предмет',
      'Выделите объект с самой сложной формой'
    ]
  }
];

export const SensoryGrounding: React.FC<SensoryFocusProps> = ({
  techniqueId,
  mode,
  protocolId, 
  currentIndex = 0
}) => {
  const [selectedSense, setSelectedSense] = useState<string | null>(null);
  const [currentInstruction, setCurrentInstruction] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const selectedSenseData = sensoryFocusOptions.find(s => s.id === selectedSense);

  const handleSenseSelect = (senseId: string) => {
    setSelectedSense(senseId);
    setCurrentInstruction(0);
    setIsCompleted(false);
  };

  const handleNextInstruction = () => {
    if (selectedSenseData && currentInstruction < selectedSenseData.instructions.length - 1) {
      setCurrentInstruction(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setSelectedSense(null);
    setIsCompleted(false);
  };

  if (!selectedSense) {
    return (
      <View style={styles.container}>   
        <View style={styles.optionsContainer}>
          {sensoryFocusOptions.map(option => (
            <TouchableOpacity
              key={option.id}
              style={[styles.optionCard, { borderColor: option.color }]}
              onPress={() => handleSenseSelect(option.id)}
            >
              <Text style={[styles.optionEmoji, { color: option.color }]}>
                {option.emoji}
              </Text>
              <Text style={styles.optionTitle}>{option.title}</Text>
              <Text style={styles.optionDescription}>
                Глубокая концентрация на {option.id === 'sound' ? 'звуках' : option.id === 'touch' ? 'ощущениях' : 'зрении'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  }

  if (isCompleted) {
    return (
      <View style={[styles.container, { backgroundColor: `${selectedSenseData!.color}15` }]}>
        <Text style={styles.emoji}>🎯</Text>
        <Text style={styles.title}>Фокус достигнут!</Text>
        <Text style={styles.completionText}>
          Вы успешно сконцентрировались на {selectedSenseData!.title.toLowerCase()}. 
          Это помогает вернуться в настоящее мгновение.
        </Text>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: selectedSenseData!.color }]}
          onPress={handleRestart}
        >
          <Text style={styles.buttonText}>Выбрать другой фокус</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: `${selectedSenseData!.color}15` }]}>
      <View style={styles.header}>
        <Text style={[styles.senseTitle, { color: selectedSenseData!.color }]}>
          {selectedSenseData!.emoji} {selectedSenseData!.title}
        </Text>
        <Text style={styles.progress}>
          {currentInstruction + 1}/{selectedSenseData!.instructions.length}
        </Text>
      </View>

      <View style={styles.instructionContainer}>
        <Text style={styles.instructionText}>
          {selectedSenseData!.instructions[currentInstruction]}
        </Text>
        
        <View style={styles.timerHint}>
          <Text style={styles.timerText}>⏱️ Не спешите. Осознавайте 15-30 секунд.</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: selectedSenseData!.color }]}
        onPress={handleNextInstruction}
      >
        <Text style={styles.buttonText}>
          {currentInstruction === selectedSenseData!.instructions.length - 1 ? 'Завершить' : 'Далее'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 40,
    lineHeight: 22,
  },
  optionsContainer: {
    gap: 16,
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  optionEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  optionDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  // Стили для экрана инструкций
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  senseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
  },
  progress: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  instructionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  instructionText: {
    fontSize: 22,
    textAlign: 'center',
    color: '#1F2937',
    lineHeight: 32,
    fontWeight: '500',
    marginBottom: 24,
  },
  timerHint: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  timerText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  // Стили для экрана завершения
  emoji: {
    fontSize: 64,
    textAlign: 'center',
    marginBottom: 24,
  },
  completionText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
    lineHeight: 24,
    marginBottom: 40,
    marginTop: 8,
  },
});