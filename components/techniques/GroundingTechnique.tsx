import { TechniqueInteractiveProps } from '@/lib/data';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const senses = [
  { type: 'see', label: '5 вещей, которые вы видите', emoji: '👀', count: 5 },
  { type: 'touch', label: '4 вещи, которые вы ощущаете', emoji: '✋', count: 4 },
  { type: 'hear', label: '3 звука, которые вы слышите', emoji: '👂', count: 3 },
  { type: 'smell', label: '2 запаха, которые вы чувствуете', emoji: '👃', count: 2 },
  { type: 'taste', label: '1 вкус, который вы ощущаете', emoji: '👅', count: 1 },
];

export const GroundingTechnique: React.FC<TechniqueInteractiveProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [inputs, setInputs] = useState<string[]>(Array(senses[currentStep].count).fill(''));
  const [isCompleted, setIsCompleted] = useState(false);

  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleNext = () => {
    if (inputs.some(i => i.trim() === '')) return; // нельзя перейти, пока не заполнено
    if (currentStep < senses.length - 1) {
      setCurrentStep(prev => prev + 1);
      setInputs(Array(senses[currentStep + 1].count).fill(''));
    } else {
      setIsCompleted(true);
      setTimeout(() => onComplete(), 1000);
    }
  };

  if (isCompleted) {
    return (
      <View style={styles.center}>
        <Text style={styles.completedText}>
          🎉 Отлично! Заземление завершено.
        </Text>
      </View>
    );
  }

  const currentSense = senses[currentStep];

  return (
    <View style={styles.center}>
      <Text style={styles.emoji}>{currentSense.emoji}</Text>
      <Text style={styles.label}>{currentSense.label}</Text>
      <Text style={styles.instruction}>Введите их ниже:</Text>

      {inputs.map((val, idx) => (
        <TextInput
          key={idx}
          style={styles.input}
          placeholder={`${idx + 1}`}
          value={val}
          onChangeText={(text) => handleInputChange(idx, text)}
        />
      ))}

      <Text style={styles.step}>Шаг {currentStep + 1} из {senses.length}</Text>

      <TouchableOpacity
        style={[styles.button, inputs.some(i => i.trim() === '') && styles.buttonDisabled]}
        onPress={handleNext}
        disabled={inputs.some(i => i.trim() === '')}
      >
        <Text style={styles.buttonText}>
          {currentStep === senses.length - 1 ? 'Завершить' : 'Далее'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center', marginTop: 20 },
  emoji: { fontSize: 36, marginBottom: 12 },
  label: { fontSize: 20, fontWeight: '600', marginBottom: 8, textAlign: 'center' },
  instruction: { fontSize: 14, color: '#6B7280', marginBottom: 12 },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  step: { fontSize: 12, color: '#9CA3AF', marginBottom: 16 },
  button: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  buttonDisabled: { backgroundColor: '#A5B4FC' },
  buttonText: { color: 'white', fontWeight: '600' },
  completedText: { fontSize: 18, color: '#10B981', textAlign: 'center', marginTop: 20 },
});
