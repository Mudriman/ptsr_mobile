import React, { useState, useEffect } from "react";
import { View, Text, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SupportMessage } from "@/components/SupportMessage";
import { Button } from "@/components/Button";
import { protocols } from "@/lib/data";
import { ProgressBar } from "@/components/ProgressBar";
import { StepCard } from "@/components/StepCard";
import { useBreathingLogic } from "@/hooks/BreathingLogic";

// Тип для ключей protocols
type ProtocolKey = keyof typeof protocols;

export const ProtocolScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  // Проверяем валидность state и приводим к ProtocolKey
  const stateParam = params.state as string;
  const isValidState = Object.keys(protocols).includes(stateParam);
  const state: ProtocolKey = isValidState ? stateParam as ProtocolKey : 'panic';
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);
  
  const currentProtocol = protocols[state];
  const step = currentProtocol[currentStep];

  const {
    breathCount,
    getBreathPhase,
    getBreathSize,
    getPhaseColor,
  } = useBreathingLogic(isBreathing);

  // Управление завершением дыхания
  useEffect(() => {
    if (isBreathing && breathCount >= 41) {
      setIsBreathing(false);
      setTimeout(() => {
        if (currentStep < currentProtocol.length - 1) {
          setCurrentStep(currentStep + 1);
        } else {
          router.back();
        }
      }, 500);
    }
  }, [breathCount, isBreathing, currentStep, currentProtocol.length, router]);

  const handleNext = () => {
    if (isBreathing) return;

    if (step.action === "Начать дыхание") {
      setIsBreathing(true);
    } else if (currentStep < currentProtocol.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.back();
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <ScrollView 
        contentContainerStyle={{ 
          padding: 20,
          paddingBottom: 40 
        }}
        showsVerticalScrollIndicator={false}
      >
        <SupportMessage
          type="progress"
          message="Следуйте шагам протокола для восстановления эмоционального равновесия"
        />

        <ProgressBar 
          currentStep={currentStep} 
          totalSteps={currentProtocol.length} 
        />
        
        <StepCard
          step={step}
          isBreathing={isBreathing}
          breathCount={breathCount}
          getBreathPhase={getBreathPhase}
          getBreathSize={getBreathSize}
          getPhaseColor={getPhaseColor}
        />

        <Button
          variant={isBreathing ? "secondary" : "primary"}
          size="lg"
          fullWidth
          onClick={handleNext}
          disabled={isBreathing}
          icon={
            !isBreathing && step.action === "Завершить" ? (
              <MaterialCommunityIcons name="check-circle" size={20} color="white" />
            ) : undefined
          }
        >
          {isBreathing ? "Дышите..." : step.action}
        </Button>

        {isBreathing && (
          <Text style={{
            fontSize: 14,
            textAlign: 'center',
            color: '#6B7280',
            marginTop: 16,
          }}>
            Процесс запущен автоматически. Просто сосредоточьтесь на дыхании.
          </Text>
        )}
      </ScrollView>
    </View>
  );
};

export default ProtocolScreen;