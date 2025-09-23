import { protocols } from '@/lib/data';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ProgressiveRelaxationProps {
    techniqueId: string;
    mode?: string;
    protocolId?: string;
    currentIndex?: number;
}

const muscleGroups = [
    {
        name: 'Кисти и предплечья',
        instruction: 'Сожмите кулаки и напрягите предплечья на 5 секунд... затем расслабьте',
        duration: 10,
        emoji: '✊'
    },
    {
        name: 'Бицепсы и плечи',
        instruction: 'Напрягите бицепсы и поднимите плечи к ушам... затем расслабьте',
        duration: 10,
        emoji: '💪'
    },
    {
        name: 'Мышцы лица',
        instruction: 'Сожмите челюсть, наморщите лоб, зажмурьтесь... затем расслабьте',
        duration: 10,
        emoji: '😠'
    },
    {
        name: 'Шея и горло',
        instruction: 'Напрягите шею, втяните подбородок... затем расслабьте',
        duration: 10,
        emoji: '👤'
    },
    {
        name: 'Грудь и плечи',
        instruction: 'Сведите лопатки, напрягите грудные мышцы... затем расслабьте',
        duration: 10,
        emoji: '👔'
    },
    {
        name: 'Пресс и спина',
        instruction: 'Напрягите мышцы живота и поясницы... затем расслабьте',
        duration: 10,
        emoji: '🦴'
    },
    {
        name: 'Ягодицы и бедра',
        instruction: 'Сожмите ягодицы и напрягите бедра... затем расслабьте',
        duration: 10,
        emoji: '🍑'
    },
    {
        name: 'Икры и стопы',
        instruction: 'Напрягите икры и согните стопы... затем расслабьте',
        duration: 10,
        emoji: '👣'
    }
];

export const ProgressiveRelaxation: React.FC<ProgressiveRelaxationProps> = ({
    techniqueId,
    mode,
    protocolId,
    currentIndex = 0
}) => {
    const router = useRouter();
    const [currentGroup, setCurrentGroup] = useState(0);
    const [timer, setTimer] = useState(muscleGroups[currentGroup].duration);
    const [isTense, setIsTense] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const handleComplete = () => {
        if (mode === 'protocol' && protocolId) {
            const protocol = protocols[protocolId as keyof typeof protocols];
            const nextIndex = currentIndex + 1;

            if (protocol && nextIndex < protocol.techniques.length) {
                router.push({
                    pathname: "/techniques/[id]",
                    params: {
                        id: protocol.techniques[nextIndex],
                        mode: 'protocol',
                        protocolId: protocolId,
                        currentIndex: nextIndex
                    }
                });
            } else {
                router.back();
            }
        } else {
            router.back();
        }
    };

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setTimer(prev => {
                if (prev <= 1) {
                    if (isTense) {
                        // Завершили фазу напряжения - переходим к расслаблению
                        setIsTense(false);
                        return 5; // 5 секунд на расслабление
                    } else {
                        // Завершили фазу расслабления - переходим к следующей группе
                        if (currentGroup < muscleGroups.length - 1) {
                            setCurrentGroup(prev => prev + 1);
                            setIsTense(true);
                            return muscleGroups[currentGroup + 1].duration;
                        } else {
                            handleComplete();
                            return 0;
                        }
                    }
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [currentGroup, isTense, isPaused]);

    const handleNext = () => {
        if (currentGroup < muscleGroups.length - 1) {
            setCurrentGroup(prev => prev + 1);
            setIsTense(true);
            setTimer(muscleGroups[currentGroup + 1].duration);
        } else {
            handleComplete();
        }
    };

    const handlePrevious = () => {
        if (currentGroup > 0) {
            setCurrentGroup(prev => prev - 1);
            setIsTense(true);
            setTimer(muscleGroups[currentGroup - 1].duration);
        }
    };

    const handleSkip = () => {
        handleComplete();
    };

    const currentMuscle = muscleGroups[currentGroup];
    const progress = ((currentGroup + 1) / muscleGroups.length) * 100;

    return (
        <View style={[styles.container, { backgroundColor: isTense ? '#FEF3C7' : '#ECFDF5' }]}>
            {/* Прогресс бар */}
            <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: `${progress}%` }]} />
            </View>

            <Text style={styles.progressText}>
                {currentGroup + 1} из {muscleGroups.length}
            </Text>

            <View style={styles.content}>
                <Text style={styles.emoji}>{currentMuscle.emoji}</Text>
                <Text style={styles.muscleName}>{currentMuscle.name}</Text>

                <View style={styles.timerCircle}>
                    <Text style={styles.timerText}>{timer}</Text>
                    <Text style={styles.timerLabel}>сек</Text>
                </View>

                <Text
                    style={[
                        styles.phaseText,
                        { color: isTense ? '#D97706' : '#059669' }, // Динамический цвет
                    ]}
                >
                    {isTense ? 'НАПРЯГАЕМ' : 'РАССЛАБЛЯЕМ'}
                </Text>

                <Text style={styles.instruction}>
                    {currentMuscle.instruction}
                </Text>

                {isTense && (
                    <Text style={styles.tensionHint}>
                        Держите напряжение {currentMuscle.duration} секунд
                    </Text>
                )}
            </View>

            <View style={styles.controls}>
                <TouchableOpacity
                    style={[styles.button, styles.secondaryButton]}
                    onPress={handlePrevious}
                    disabled={currentGroup === 0}
                >
                    <Text style={styles.buttonText}>Назад</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: isPaused ? '#10B981' : '#F59E0B' }]}
                    onPress={() => setIsPaused(!isPaused)}
                >
                    <Text style={styles.buttonText}>
                        {isPaused ? 'Продолжить' : 'Пауза'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleNext}
                >
                    <Text style={styles.buttonText}>
                        {currentGroup === muscleGroups.length - 1 ? 'Завершить' : 'Далее'}
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={[styles.button, styles.skipButton]}
                onPress={handleSkip}
            >
                <Text style={styles.buttonText}>Пропустить технику</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 20,
        textAlign: 'center',
    },
    progressContainer: {
        width: '100%',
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
    content: {
        alignItems: 'center',
        marginBottom: 32,
    },
    emoji: {
        fontSize: 64,
        marginBottom: 16,
    },
    muscleName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#4F46E5',
        marginBottom: 24,
        textAlign: 'center',
    },
    timerCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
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
    phaseText: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 16,
        textTransform: 'uppercase',
    },
    instruction: {
        fontSize: 16,
        color: '#374151',
        textAlign: 'center',
        marginBottom: 8,
        lineHeight: 24,
    },
    tensionHint: {
        fontSize: 14,
        color: '#D97706',
        fontStyle: 'italic',
        marginTop: 8,
    },
    controls: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    button: {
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
    buttonText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
});