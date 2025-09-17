import { TechniqueInteractiveProps } from '@/lib/data';
import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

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

export const BodyScanTechnique: React.FC<TechniqueInteractiveProps> = ({ 
  onComplete = () => {} // Default to empty function to prevent undefined errors
}) => {
  const [currentPart, setCurrentPart] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [timer, setTimer] = useState(10); // 10-second timer per body part

  // Timer logic
  useEffect(() => {
    if (isCompleted) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          if (currentPart < bodyParts.length - 1) {
            setCurrentPart(prevPart => prevPart + 1);
            return 10; // Reset timer for next body part
          } else {
            setIsCompleted(true);
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, [currentPart, isCompleted]);

  const handleNext = () => {
    if (currentPart < bodyParts.length - 1) {
      setCurrentPart(prev => prev + 1);
      setTimer(10); // Reset timer
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentPart(0);
    setIsCompleted(false);
    setTimer(10);
  };

  const handleExit = () => {
    onComplete();
  };

  if (isCompleted) {
    return (
      <View style={{ alignItems: 'center', marginTop: 16, padding: 20 }}>
        <Text style={{ fontSize: 18, color: '#10B981', textAlign: 'center', fontWeight: '600' }}>
          ✅ Медитация завершена!
        </Text>
        <Text style={{ fontSize: 14, color: '#6B7280', textAlign: 'center', marginTop: 8, marginBottom: 20 }}>
          Вы успешно прошли сканирование тела. Чувствуете себя спокойнее?
        </Text>
        
        <TouchableOpacity
          style={{
            backgroundColor: '#4F46E5',
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: 20,
            marginBottom: 12,
          }}
          onPress={handleRestart}
          accessibilityLabel="Повторить медитацию"
        >
          <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>
            Повторить
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#6B7280',
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: 20,
          }}
          onPress={handleExit}
          accessibilityLabel="Выйти из медитации"
        >
          <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>
            Выйти
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ alignItems: 'center', marginTop: 16, padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 12, textAlign: 'center', color: '#1F2937' }}>
        Медитация: Сканирование тела
      </Text>
      
      <Text style={{ fontSize: 24, color: '#4F46E5', fontWeight: '700', marginBottom: 16 }}>
        {bodyParts[currentPart].name}
      </Text>

      <Text style={{ fontSize: 16, color: '#374151', textAlign: 'center', marginBottom: 20, lineHeight: 24 }}>
        {bodyParts[currentPart].instruction}
      </Text>

      <Text style={{ fontSize: 14, color: '#6B7280', textAlign: 'center', marginBottom: 20 }}>
        {currentPart + 1} из {bodyParts.length} | Осталось: {timer} сек
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: '#4F46E5',
          paddingHorizontal: 24,
          paddingVertical: 12,
          borderRadius: 20,
        }}
        onPress={handleNext}
        accessibilityLabel={`Перейти к следующей части тела или завершить медитацию`}
      >
        <Text style={{ color: 'white', fontWeight: '600', fontSize: 16 }}>
          {currentPart === bodyParts.length - 1 ? 'Завершить' : 'Далее'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};