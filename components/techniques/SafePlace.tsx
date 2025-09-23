import React, { useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface SafePlaceProps {
  techniqueId: string;
  mode?: string;
  protocolId?: string;
  currentIndex?: number;
  onComplete?: () => void;
}

const relaxationPhrase = "Я в полной безопасности. Здесь тихо и спокойно.";

const { width, height } = Dimensions.get('window');

export const SafePlace: React.FC<SafePlaceProps> = ({
  techniqueId,
  mode,
  protocolId, 
  currentIndex = 0,
  onComplete
}) => {
  const [step, setStep] = useState<'setup' | 'visualize' | 'relax'>('setup');
  const [safePlaceDescription, setSafePlaceDescription] = useState('');

  const handleComplete = () => {
    onComplete?.();
  };

  const handleNext = () => {
    if (step === 'setup' && safePlaceDescription.trim()) {
      setStep('visualize');
    } else if (step === 'visualize') {
      setStep('relax');
    }
  };

  const handleRestart = () => {
    setStep('setup');
    setSafePlaceDescription('');
  };

  const handleBackToVisualize = () => {
    setStep('visualize');
  };

  if (step === 'setup') {
    return (
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.title}>Создайте безопасное место</Text>

            <Text style={styles.instruction}>
              Опишите место, где вы чувствуете себя абсолютно безопасно и спокойно:
            </Text>

            <TextInput
              style={styles.textInput}
              multiline
              numberOfLines={4}
              placeholder="Например: солнечная поляна в лесу, берег моря, уютная комната..."
              placeholderTextColor="#9CA3AF"
              value={safePlaceDescription}
              onChangeText={setSafePlaceDescription}
              textAlignVertical="top"
            />

            <Text style={styles.hint}>
              💡 Представьте детали: звуки, запахи, ощущения
            </Text>
          </ScrollView>

          <TouchableOpacity
            style={[styles.button, !safePlaceDescription.trim() && styles.buttonDisabled]}
            onPress={handleNext}
            disabled={!safePlaceDescription.trim()}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>Продолжить</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  if (step === 'visualize') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: '#F0F9FF' }]}>
        <Text style={styles.emoji}>🌄</Text>
        <Text style={styles.title}>Визуализируйте ваше место</Text>
        
        <View style={styles.visualizationContent}>
          <Text style={styles.placeDescription}>
            "{safePlaceDescription}"
          </Text>
          
          <Text style={styles.guideText}>
            Закройте глаза и представьте себя в этом месте.{'\n'}
            Ощутите покой и безопасность.
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.button}
          onPress={handleNext}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Я представил(а)</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // step === 'relax'
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]}>
      <Text style={styles.emoji}>🕊️</Text>
      <Text style={styles.title}>Наслаждайтесь покоем</Text>
      
      <View style={styles.relaxationContent}>
        <Text style={styles.phrase}>
          {relaxationPhrase}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]}
          onPress={handleBackToVisualize}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Вернуться</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={handleComplete}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Завершить</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.02,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: height * 0.03,
  },
  title: {
    fontSize: width * 0.06,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: height * 0.01,
  },
  instruction: {
    fontSize: width * 0.045,
    textAlign: 'center',
    color: '#374151',
    marginBottom: height * 0.03,
    lineHeight: width * 0.06,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: width * 0.04,
    fontSize: width * 0.045,
    backgroundColor: '#F9FAFB',
    marginBottom: height * 0.02,
    minHeight: height * 0.15,
    maxHeight: height * 0.25,
  },
  hint: {
    fontSize: width * 0.04,
    color: '#4B5563',
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: height * 0.01,
  },
  emoji: {
    fontSize: width * 0.15,
    textAlign: 'center',
    marginBottom: height * 0.03,
  },
  visualizationContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
  },
  placeDescription: {
    fontSize: width * 0.045,
    fontStyle: 'italic',
    color: '#374151',
    textAlign: 'center',
    marginBottom: height * 0.01,
    lineHeight: width * 0.06,
  },
  guideText: {
    fontSize: width * 0.042,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: height * 0.01,
    lineHeight: width * 0.058,
  },
  relaxationContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
  },
  phrase: {
    fontSize: width * 0.055,
    fontWeight: '600',
    color: '#059669',
    textAlign: 'center',
    lineHeight: width * 0.07,
  },
  controls: {
    flexDirection: 'row',
    gap: width * 0.03,
    paddingBottom: height * 0.03,
    width: '100%',
  },
  button: {
    flex: 1,
    backgroundColor: '#3B82F6',
    paddingVertical: height * 0.02,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    marginTop: height * 0.01,
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  secondaryButton: {
    backgroundColor: '#6B7280',
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: width * 0.045,
    fontWeight: '600',
  },
});