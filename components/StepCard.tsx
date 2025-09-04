import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ProtocolStep } from '@/lib/data';

interface StepCardProps {
  step: ProtocolStep;
  isBreathing: boolean;
  breathCount: number;
  getBreathPhase: () => string;
  getBreathSize: () => number;
  getPhaseColor: () => string;
}

export const StepCard: React.FC<StepCardProps> = ({
  step,
  isBreathing,
  breathCount,
  getBreathPhase,
  getBreathSize,
  getPhaseColor,
}) => {
  return (
    <View style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 20,
      padding: 24,
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
      borderWidth: 1,
      borderColor: '#F3F4F6',
    }}>
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 20,
          backgroundColor: '#EEF2FF',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
        }}>
          <MaterialCommunityIcons name={step.icon as any} size={36} color="#4F46E5" />
        </View>
      </View>
      
      <Text style={{
        fontSize: 22,
        fontWeight: '700',
        textAlign: 'center',
        color: '#1F2937',
        marginBottom: 12,
      }}>
        {step.title}
      </Text>
      
      <Text style={{
        fontSize: 16,
        textAlign: 'center',
        color: '#6B7280',
        lineHeight: 24,
        marginBottom: 24,
      }}>
        {step.description}
      </Text>

      {isBreathing && (
        <BreathingAnimation
          breathCount={breathCount}
          getBreathPhase={getBreathPhase}
          getBreathSize={getBreathSize}
          getPhaseColor={getPhaseColor}
        />
      )}
    </View>
  );
};

// Дополнительный компонент для анимации дыхания
const BreathingAnimation: React.FC<{
  breathCount: number;
  getBreathPhase: () => string;
  getBreathSize: () => number;
  getPhaseColor: () => string;
}> = ({ breathCount, getBreathPhase, getBreathSize, getPhaseColor }) => {
  return (
    <View style={{ alignItems: 'center', marginTop: 16 }}>
      <Text style={{
        fontSize: 20,
        fontWeight: '600',
        color: getPhaseColor(),
        marginBottom: 20,
      }}>
        {getBreathPhase()}
      </Text>
      
      <View style={{
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 4,
        borderColor: '#E5E7EB',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
      }}>
        <View
          style={{
            backgroundColor: getPhaseColor(),
            borderRadius: getBreathSize() / 2,
            width: getBreathSize(),
            height: getBreathSize(),
            opacity: 0.8,
          }}
        />
      </View>
      
      <Text style={{
        fontSize: 14,
        color: '#6B7280',
        backgroundColor: '#F5F3FF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
      }}>
        {Math.floor(breathCount / 14) + 1} из 3 циклов
      </Text>
    </View>
  );
};