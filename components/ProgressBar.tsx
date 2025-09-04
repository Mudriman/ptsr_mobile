import React from 'react';
import { View } from 'react-native';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ 
  currentStep, 
  totalSteps 
}) => {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={{
            height: 4,
            flex: 1,
            marginHorizontal: 2,
            borderRadius: 2,
            backgroundColor: index === currentStep
              ? '#4F46E5'
              : index < currentStep
              ? '#A5B4FC'
              : '#E5E7EB',
          }}
        />
      ))}
    </View>
  );
};